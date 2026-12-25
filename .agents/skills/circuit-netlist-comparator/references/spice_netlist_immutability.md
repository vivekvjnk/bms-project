# SPICE Netlist Verification & Layout Immutability Specification

## 1. Overview

In the VHL Assembly Synthesis lifecycle, there is a fundamental separation of concerns:
- **Assembly ANA** and **Assembly Archy** establish the electrical schematic netlist.
- **Assembly Layout** determines spatial component placement, legalization, and physical keepouts.

Under no circumstances should physical placement modifications alter the electrical netlist. If components, ports, or connections differ between the pre-layout schematic and post-layout assembly, an illegal regression has occurred.

---

## 2. The SPICE Ground-Truth Workflow

```text
[Stage 2: ANA Finishes TSX Netlist Wiring]
                    │
                    ▼
[Archy Accepts Netlist & Generates SPICE Baseline]
 node tools/circuit_json_to_spice.js \
   dist/<assembly>/circuit.json \
   assemblies/<assembly>/<assembly>.baseline.cir
                    │
                    ▼
[Commit Baseline to Git Version Control]
 git add assemblies/<assembly>/<assembly>.baseline.cir
 git commit -m "chore(assembly): establish ground-truth SPICE netlist baseline"
                    │
                    ▼
[Stage 3: Layout Executes 5-Stage Physical Placement Pipeline]
 (Moves coordinates, expands pad enclosures, legalizes overlaps)
                    │
                    ▼
[Pre-Signoff Netlist Immutability Gate]
 python3 tools/verify_netlist_equivalence.py \
   --baseline assemblies/<assembly>/<assembly>.baseline.cir \
   --modified dist/<assembly>/circuit.json
                    │
          ┌─────────┴─────────┐
          │ (MATCH)           │ (MISMATCH)
          ▼                   ▼
    [GATE PASSED]       [GATE REJECTED]
   Layout changes are   Layout illegally modified
   100% spatial.        schematic! Task aborted.
```

---

## 3. Tool Reference

### `tools/circuit_json_to_spice.js`
Converts any valid Circuit JSON artifact into standard ngspice-compatible format:
```bash
node .agents/skills/circuit-netlist-comparator/tools/circuit_json_to_spice.js \
  dist/<assembly>/<assembly>/circuit.json \
  assemblies/<assembly>/<assembly>.baseline.cir
```

### `tools/verify_netlist_equivalence.py`
Audits post-layout designs against the version-controlled baseline:
```bash
python3 .agents/skills/circuit-netlist-comparator/tools/verify_netlist_equivalence.py \
  --baseline assemblies/<assembly>/<assembly>.baseline.cir \
  --modified dist/<assembly>/<assembly>/circuit.json
```
- **Exit Code 0**: 100% Netlist Equivalence.
- **Exit Code 1**: Netlist drift detected (reports missing/added components or severed nets).
