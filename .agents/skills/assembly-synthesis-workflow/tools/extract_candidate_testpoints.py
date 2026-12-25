#!/usr/bin/env python3
"""
extract_candidate_testpoints.py

Mines physical routed vias from circuit.json associated with specific target net names
to synthesize non-invasive silkscreen test point labels (<silkscreentext ... />) for Assembly Archy.
"""

import sys
import os
import json
import argparse

def mine_vias_for_nets(circuit_json_path, target_net_names):
    if not os.path.exists(circuit_json_path):
        print(f"Error: circuit.json not found at {circuit_json_path}", file=sys.stderr)
        sys.exit(1)

    with open(circuit_json_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    # 1. Map source_traces and pcb_traces
    # source_traces have: source_trace_id, name, connected_source_net_ids, connected_source_port_ids
    traces_by_id = {}
    net_to_trace_ids = {}
    for item in data:
        if item.get("type") == "source_trace":
            tid = item.get("source_trace_id")
            tname = item.get("name", "")
            traces_by_id[tid] = item
            for net in target_net_names:
                if net.lower() in tname.lower():
                    net_to_trace_ids.setdefault(net, set()).add(tid)

    # 2. Match pcb_vias
    # pcb_via has: pcb_via_id, x, y, pcb_trace_id
    vias = [item for item in data if item.get("type") == "pcb_via"]
    
    # Also find pcb_traces which map pcb_trace_id to source_trace_id
    pcb_to_source_trace = {}
    for item in data:
        if item.get("type") == "pcb_trace":
            pid = item.get("pcb_trace_id")
            sid = item.get("source_trace_id")
            if pid and sid:
                pcb_to_source_trace[pid] = sid

    results = {}
    for net in target_net_names:
        matching_tids = net_to_trace_ids.get(net, set())
        candidate_vias = []
        for via in vias:
            via_pid = via.get("pcb_trace_id")
            via_sid = pcb_to_source_trace.get(via_pid)
            if via_sid in matching_tids:
                candidate_vias.append({
                    "via_id": via.get("pcb_via_id"),
                    "x": via.get("x"),
                    "y": via.get("y"),
                    "source_trace_id": via_sid
                })
        results[net] = candidate_vias

    return results

def main():
    parser = argparse.ArgumentParser(description="Mine physical via coordinates for silkscreen testpoint generation")
    parser.add_argument("--circuit-json", required=True, help="Path to dist/<assembly>/<assembly>/circuit.json")
    parser.add_argument("--nets", nargs="+", required=True, help="Target net name patterns (e.g. CTRL_CHG CTRL_DSG 3V3 12V ISENSE)")
    parser.add_argument("--font-size", default="0.6mm", help="Silkscreen text font size (default: 0.6mm)")
    parser.add_argument("--offset-y", type=float, default=1.0, help="Y offset from via center in mm (default: 1.0mm)")

    args = parser.parse_args()

    results = mine_vias_for_nets(args.circuit_json, args.nets)

    print("=" * 80)
    print("        CANDIDATE VIA MINING & SILKSCREEN TEST POINT SYNTHESIS")
    print("=" * 80)
    print(f"Target Circuit JSON: {args.circuit_json}")
    print(f"Searched Nets      : {', '.join(args.nets)}")
    print("-" * 80)

    total_found = 0
    generated_jsx = []

    for net, vias in results.items():
        if not vias:
            print(f"[-] Net '{net:15s}': 0 matching vias found (try component pin instead)")
            continue
        
        # Pick the most accessible via (first candidate or midpoint)
        best_via = vias[0]
        label = f"TP_{net.upper()}"
        lbl_x = best_via['x']
        lbl_y = best_via['y'] + args.offset_y
        total_found += 1
        print(f"[+] Net '{net:15s}': Found {len(vias)} via(s). Best via at ({best_via['x']:.2f}mm, {best_via['y']:.2f}mm)")
        
        jsx = f'<silkscreentext text="{label}" pcbX="{lbl_x:.2f}mm" pcbY="{lbl_y:.2f}mm" fontSize="{args.font_size}" layer="top" />'
        generated_jsx.append(jsx)

    print("-" * 80)
    print(f"Generated JSX Test Point Silkscreen Tags ({total_found} labels):")
    print("-" * 80)
    for tag in generated_jsx:
        print(f"  {tag}")
    print("=" * 80)

if __name__ == "__main__":
    main()
