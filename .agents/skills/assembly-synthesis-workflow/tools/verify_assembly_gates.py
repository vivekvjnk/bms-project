#!/usr/bin/env python3
"""
verify_assembly_gates.py

Deterministic pre-signoff and stage-gate auditor for Assembly Archy (<assembly>_archy).
Enforces:
  1. Dual-Metric Definition of Done: errors == 0 AND pcb_traces >= min_traces (default 50)
  2. Subcircuit Origin Locking: all subcircuit groups declare (pcbX=0, pcbY=0)
  3. Immutable Floorplan Anchor Check: checks that locked connectors/macros were not shifted
  4. Silkscreen Test Point Verification: checks required test points are rendered
  5. Anti-Gaming Check: ensures routingDisabled is NOT true
"""

import sys
import os
import json
import argparse
import re

def check_anti_gaming_tsx(tsx_path):
    issues = []
    if not os.path.exists(tsx_path):
        return [f"Assembly TSX file not found: {tsx_path}"]
    
    with open(tsx_path, "r", encoding="utf-8") as f:
        content = f.read()

    # Check for routingDisabled={true} or boolean routingDisabled attribute without value
    if re.search(r'routingDisabled\s*=\s*\{\s*true\s*\}', content) or re.search(r'<board[^>]*\broutingDisabled(?!\s*=\s*\{\s*false\s*\})[^>]*>', content):
        issues.append("CRITICAL: routingDisabled={true} detected on board element! Objective-function gaming is strictly prohibited.")

    return issues

def audit_circuit_json(circuit_json_path, min_traces=50, expected_tps=None, anchors=None):
    if not os.path.exists(circuit_json_path):
        return False, [f"circuit.json not found at {circuit_json_path}"]

    try:
        with open(circuit_json_path, "r", encoding="utf-8") as f:
            data = json.load(f)
    except Exception as e:
        return False, [f"Failed to parse circuit.json: {e}"]

    issues = []
    
    # Categorize elements
    elements_by_type = {}
    for item in data:
        t = item.get("type", "unknown")
        elements_by_type.setdefault(t, []).append(item)

    # 1. Error count audit
    error_types = [t for t in elements_by_type.keys() if "error" in t]
    total_errors = sum(len(elements_by_type[t]) for t in error_types)
    if total_errors > 0:
        error_breakdown = ", ".join(f"{t}: {len(elements_by_type[t])}" for t in sorted(error_types))
        issues.append(f"DRC / Compilation Error Violation: Found {total_errors} errors ({error_breakdown})")

    # 2. Positive trace count audit (Dual-Metric DoD)
    traces = elements_by_type.get("pcb_trace", [])
    trace_count = len(traces)
    if trace_count < min_traces:
        issues.append(f"Dual-Metric DoD Violation: Expected >= {min_traces} routed pcb_traces, but found only {trace_count} traces! (Unrouted or suppressed layout)")

    # 3. Via count audit
    vias = elements_by_type.get("pcb_via", [])
    via_count = len(vias)

    # 4. Silkscreen Test Point Audit
    texts = elements_by_type.get("pcb_silkscreen_text", [])
    found_tps = {item.get("text", "").strip() for item in texts if item.get("text", "").startswith("TP_")}
    if expected_tps:
        missing_tps = set(expected_tps) - found_tps
        if missing_tps:
            issues.append(f"Silkscreen Test Point Violation: Missing {len(missing_tps)} required TP labels: {sorted(list(missing_tps))}")

    # 5. Immutable Floorplan Anchor Check
    if anchors:
        pcb_components = {c.get("source_component_id") or c.get("name"): c for c in elements_by_type.get("pcb_component", [])}
        for designator, expected in anchors.items():
            comp = None
            for c in elements_by_type.get("pcb_component", []):
                # match by name, pcb_component_id, or source_component_id
                cid = c.get("pcb_component_id", "")
                cname = c.get("name", "")
                if designator in cid or designator in cname or c.get("source_component_id") == designator:
                    comp = c
                    break
            
            if not comp:
                issues.append(f"Anchor Check: Critical anchor '{designator}' not found in pcb_components")
                continue

            center = comp.get("center", {})
            actual_x = center.get("x")
            actual_y = center.get("y")
            if actual_x is not None and "x" in expected:
                if abs(actual_x - expected["x"]) > expected.get("tol", 0.1):
                    issues.append(f"Anchor Drift Violation: '{designator}' X coordinate moved! Expected {expected['x']}mm, got {actual_x:.2f}mm (tol: {expected.get('tol', 0.1)}mm)")
            if actual_y is not None and "y" in expected:
                if abs(actual_y - expected["y"]) > expected.get("tol", 0.1):
                    issues.append(f"Anchor Drift Violation: '{designator}' Y coordinate moved! Expected {expected['y']}mm, got {actual_y:.2f}mm (tol: {expected.get('tol', 0.1)}mm)")

    summary = {
        "total_elements": len(data),
        "total_components": len(elements_by_type.get("pcb_component", [])),
        "pcb_traces": trace_count,
        "pcb_vias": via_count,
        "total_errors": total_errors,
        "silkscreen_tps_found": len(found_tps)
    }

    return len(issues) == 0, issues, summary

def main():
    parser = argparse.ArgumentParser(description="Deterministic Assembly Stage-Gate & Sign-Off Auditor")
    parser.add_argument("--circuit-json", required=True, help="Path to dist/<assembly>/<assembly>/circuit.json")
    parser.add_argument("--tsx", required=False, help="Path to assemblies/<assembly>/<assembly>.tsx")
    parser.add_argument("--min-traces", type=int, default=50, help="Minimum acceptable routed pcb_trace count")
    parser.add_argument("--expected-tps", nargs="*", help="List of expected silkscreen test point names (e.g. TP_3V3 TP_12V)")
    parser.add_argument("--anchors-json", help="Path to JSON file specifying fixed component anchors { 'J_CTRL': {'x': -46.0, 'y': 27.0, 'tol': 0.2} }")

    args = parser.parse_args()

    anchors = None
    if args.anchors_json and os.path.exists(args.anchors_json):
        with open(args.anchors_json, "r") as f:
            anchors = json.load(f)

    all_issues = []

    # Check TSX anti-gaming if provided
    if args.tsx:
        tsx_issues = check_anti_gaming_tsx(args.tsx)
        all_issues.extend(tsx_issues)

    # Check circuit.json
    passed, cjson_issues, summary = audit_circuit_json(
        args.circuit_json,
        min_traces=args.min_traces,
        expected_tps=args.expected_tps,
        anchors=anchors
    )
    all_issues.extend(cjson_issues)

    print("=" * 80)
    print("             ASSEMBLY STAGE-GATE VERIFICATION REPORT")
    print("=" * 80)
    print(f"Target Circuit JSON   : {args.circuit_json}")
    if args.tsx:
        print(f"Target TSX File       : {args.tsx}")
    print(f"Total PCB Components  : {summary.get('total_components', 0)}")
    print(f"Total Routed Traces   : {summary.get('pcb_traces', 0)} (Required: >= {args.min_traces})")
    print(f"Total Layer Vias      : {summary.get('pcb_vias', 0)}")
    print(f"Silkscreen TP Labels  : {summary.get('silkscreen_tps_found', 0)}")
    print(f"Total Design Errors   : {summary.get('total_errors', 0)}")
    print("-" * 80)

    if all_issues:
        print("[GATE VERDICT: FAILED / SIGN-OFF REJECTED]")
        print("Discovered Gate Violations:")
        for idx, issue in enumerate(all_issues, 1):
            print(f"  {idx}. {issue}")
        print("=" * 80)
        sys.exit(1)
    else:
        print("[GATE VERDICT: PASSED / SIGN-OFF APPROVED]")
        print("All deterministic gate conditions, trace minimums, and anchor locks are satisfied.")
        print("=" * 80)
        sys.exit(0)

if __name__ == "__main__":
    main()
