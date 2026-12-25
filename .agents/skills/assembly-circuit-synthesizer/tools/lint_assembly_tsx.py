#!/usr/bin/env python3
"""
lint_assembly_tsx.py

Deterministic pre-flight netlist invariant auditor for Assembly ANA (<assembly>_ana).
Audits assemblies/<assembly>/<assembly>.tsx before invoking compiler evaluation or reporting to Archy:

Enforces strictly Netlist & Schematic Invariants:
  1. Subcircuit Root Origin-Locking: every <Subcircuit ... /> must declare pcbX="0mm" pcbY="0mm"
  2. Dot-Prefixed Subcircuit Selectors: netlist traces to subcircuit ports must use dot-prefixed selectors (e.g. .PORT or from=".SUB > .PORT")
  3. Anti-Gaming Check: ensures routingDisabled={true} is NOT present on the <board> element
"""

import sys
import os
import re
import argparse

def check_origin_locking(content, tsx_path):
    """
    Checks that every subcircuit has pcbX="0mm" pcbY="0mm" locked to global origin.
    The origin lock can be declared either:
      1. Directly at the instantiation site in the assembly file (<Subcircuit pcbX="0mm" pcbY="0mm" />), OR
      2. Declared on the root <subcircuit ... pcbX="0mm" pcbY="0mm"> element inside the module definition.
    """
    errors = []
    standard_primitives = {
        "board", "chip", "resistor", "capacitor", "inductor", "diode", "led", "transistor",
        "mosfet", "trace", "port", "group", "subcircuit", "silkscreentext", "silkscreencircle",
        "silkscreenpath", "schematicbox", "schematictext", "schematicline", "pinheader", "jumper", "net"
    }

    subcircuit_inst_pattern = re.compile(r'<([A-Z][a-zA-Z0-9]+)\s+([^>]*)/?>', re.MULTILINE)
    for match in subcircuit_inst_pattern.finditer(content):
        tag_name = match.group(1)
        props = match.group(2)
        if tag_name.lower() in standard_primitives:
            continue

        # Check if instantiation itself declares pcbX and pcbY
        has_pcb_x = re.search(r'\bpcbX\s*=\s*["\']0(?:mm)?["\']', props)
        has_pcb_y = re.search(r'\bpcbY\s*=\s*["\']0(?:mm)?["\']', props)

        if has_pcb_x and has_pcb_y:
            continue

        # Check if imported module has pcbX="0mm" pcbY="0mm" on its root <subcircuit> element
        import_pattern = re.compile(rf'import\s+.*?\b{tag_name}\b.*?from\s+["\']([^"\']+)["\']')
        import_match = import_pattern.search(content)
        module_locked = False

        if import_match:
            import_rel = import_match.group(1)
            base_dir = os.path.dirname(tsx_path)
            candidate_paths = [
                os.path.normpath(os.path.join(base_dir, import_rel + ".tsx")),
                os.path.normpath(os.path.join(base_dir, import_rel, os.path.basename(import_rel) + ".tsx")),
                os.path.normpath(os.path.join(os.getcwd(), import_rel + ".tsx")),
                os.path.normpath(os.path.join(os.getcwd(), import_rel, os.path.basename(import_rel) + ".tsx")),
                os.path.normpath(os.path.join(os.getcwd(), "modules", import_rel, os.path.basename(import_rel) + ".tsx")),
                os.path.normpath(os.path.join(os.path.dirname(base_dir), "..", import_rel + ".tsx")),
                os.path.normpath(os.path.join(os.path.dirname(base_dir), "..", import_rel, os.path.basename(import_rel) + ".tsx"))
            ]
            for cand in candidate_paths:
                if os.path.exists(cand):
                    with open(cand, "r", encoding="utf-8") as f_mod:
                        mod_content = f_mod.read()
                    if re.search(r'<subcircuit[^>]*\bpcbX\s*=\s*["\']?0(?:mm)?["\']?[^>]*\bpcbY\s*=\s*["\']?0(?:mm)?["\']?', mod_content) or \
                       re.search(r'<subcircuit[^>]*\bpcbY\s*=\s*["\']?0(?:mm)?["\']?[^>]*\bpcbX\s*=\s*["\']?0(?:mm)?["\']?', mod_content) or \
                       re.search(r'<subcircuit[^>]*\bpcbX\s*=\s*\{\s*0\s*\}[^>]*\bpcbY\s*=\s*\{\s*0\s*\}', mod_content) or \
                       re.search(r'<subcircuit[^>]*\bpcbY\s*=\s*\{\s*0\s*\}[^>]*\bpcbX\s*=\s*\{\s*0\s*\}', mod_content):
                        module_locked = True
                        break

        if not module_locked:
            start_pos = match.start()
            line_no = content.count("\n", 0, start_pos) + 1
            errors.append(
                f"Line {line_no}: Subcircuit component <{tag_name} /> lacks explicit origin-locking! "
                f"Must declare pcbX=\"0mm\" pcbY=\"0mm\" either at instantiation or on the root <subcircuit> tag in its module definition."
            )

    return errors

def lint_assembly_tsx(tsx_path):
    if not os.path.exists(tsx_path):
        return False, [f"File not found: {tsx_path}"]

    with open(tsx_path, "r", encoding="utf-8") as f:
        content = f.read()

    errors = []
    warnings = []

    # 1. Anti-gaming check: routingDisabled={true} or boolean routingDisabled
    if re.search(r'routingDisabled\s*=\s*\{\s*true\s*\}', content) or re.search(r'<board[^>]*\broutingDisabled(?!\s*=\s*\{\s*false\s*\})[^>]*>', content):
        errors.append("CRITICAL: routingDisabled={true} detected on board element! Suppressing routing is strictly prohibited.")

    # 2. Origin-locking check
    origin_errors = check_origin_locking(content, tsx_path)
    errors.extend(origin_errors)

    # 3. Port selector check: Check traces and connectsTo for missing dot-prefixes on subcircuit targets
    invalid_selector_pattern = re.compile(r'\b(from|to)\s*=\s*["\']([a-zA-Z0-9_]+)\.([A-Z0-9_]+)["\']')
    for match in invalid_selector_pattern.finditer(content):
        attr = match.group(1)
        prefix = match.group(2)
        port = match.group(3)
        if prefix.lower() not in {"net", "port"}:
            start_pos = match.start()
            line_no = content.count("\n", 0, start_pos) + 1
            warnings.append(
                f"Line {line_no}: Suspicious subcircuit port selector '{attr}=\"{prefix}.{port}\"'. "
                f"Use dot-prefixed hierarchical selector (e.g. '.{prefix} > .{port}' or '.{prefix}.{port}') for deterministic port resolution."
            )

    passed = len(errors) == 0
    return passed, errors, warnings

def main():
    parser = argparse.ArgumentParser(description="Pre-flight Netlist Linter for Assembly ANA")
    parser.add_argument("tsx_path", help="Path to assembly TSX file (e.g. assemblies/power-circuit/power-circuit.tsx)")
    parser.add_argument("--strict", action="store_true", help="Treat warnings as errors")

    args = parser.parse_args()
    tsx_file = os.path.abspath(args.tsx_path)

    print("=" * 80)
    print("       ASSEMBLY TSX PRE-FLIGHT NETLIST LINTER (ANA TIER)")
    print("=" * 80)
    print(f"Target TSX Source: {tsx_file}")
    print("-" * 80)

    passed, errors, warnings = lint_assembly_tsx(tsx_file)

    if errors:
        print(f"[!] Found {len(errors)} Invariant Violations (ERRORS):")
        for idx, err in enumerate(errors, 1):
            print(f"    {idx}. {err}")
    
    if warnings:
        print(f"\n[*] Found {len(warnings)} Code Quality Warnings:")
        for idx, warn in enumerate(warnings, 1):
            print(f"    {idx}. {warn}")

    if not errors and not warnings:
        print("[✓] Perfect! All subcircuit origin locks, port selectors, and anti-gaming netlist rules pass.")

    print("=" * 80)
    if not passed or (args.strict and warnings):
        print("[LINTER VERDICT: FAILED - REVISION REQUIRED BEFORE COMPILATION]")
        print("=" * 80)
        sys.exit(1)
    else:
        print("[LINTER VERDICT: PASSED - READY FOR COMPILATION]")
        print("=" * 80)
        sys.exit(0)

if __name__ == "__main__":
    main()
