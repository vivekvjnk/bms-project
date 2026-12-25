---
name: circuit-netlist-comparator
description: Deterministic SPICE netlist generation and netlist equivalence verification ECP for Assembly Archy, Assembly ANA, and Assembly Layout. Converts Circuit JSON into ngspice netlists using circuit-json-to-spice and audits pre-layout vs post-layout artifacts to strictly guarantee 100% netlist immutability.
license: Apache-2.0
metadata:
  author: VHL-Team
  version: "1.0"
  category: verification
  tags:
    - ecp
    - spice
    - ngspice
    - netlist-equivalence
    - netlist-immutability
    - layout-verification
---

# Circuit Netlist Comparator (SPICE Immutability ECP)

## Overview

The `circuit-netlist-comparator` Engineering Capability Package (ECP) provides deterministic tools to:
1. Convert Circuit JSON artifacts into ngspice-compatible SPICE netlists (`.cir`).
2. Establish ground-truth electrical netlist baselines committed to Git version control right after schematic acceptance.
3. Compare pre-layout vs post-layout designs to guarantee that physical placement modifications are strictly spatial and preserve **100% Netlist Immutability**.

---

## Bundled Verification Tools in `tools/`

1. **`tools/circuit_json_to_spice.js`**:
   - Node.js converter powered by `@tscircuit/circuit-json-to-spice`.
   - Converts any `circuit.json` into a clean ngspice netlist.
   - Usage:
     ```bash
     node .agents/skills/circuit-netlist-comparator/tools/circuit_json_to_spice.js \
       dist/{{assemblyName}}/{{assemblyName}}/circuit.json \
       assemblies/{{assemblyName}}/{{assemblyName}}.baseline.cir
     ```

2. **`tools/verify_netlist_equivalence.py`**:
   - Deterministic equivalence auditor. Compares Circuit JSON or SPICE files.
   - Audits component sets, port connections, trace topologies, and SPICE commands.
   - Usage:
     ```bash
     python3 .agents/skills/circuit-netlist-comparator/tools/verify_netlist_equivalence.py \
       --baseline assemblies/{{assemblyName}}/{{assemblyName}}.baseline.cir \
       --modified dist/{{assemblyName}}/{{assemblyName}}/circuit.json
     ```
   - Exit Code `0`: 100% Netlist Equivalence Confirmed.
   - Exit Code `1`: Netlist Immutability Violated (reports severed traces, deleted parts, or altered values).

---

## Operating Lifecycle

1. **Stage 2 Hand-off (Archy & ANA)**:
   - When ANA finishes TSX netlist wiring and Archy verifies electrical connectivity, Archy generates the baseline:
     ```bash
     node .agents/skills/circuit-netlist-comparator/tools/circuit_json_to_spice.js \
       dist/{{assemblyName}}/{{assemblyName}}/circuit.json \
       assemblies/{{assemblyName}}/{{assemblyName}}.baseline.cir
     ```
   - Commit `assemblies/{{assemblyName}}/{{assemblyName}}.baseline.cir` to Git version control.

2. **Stage 3 Execution (Layout)**:
   - Layout executes component sizing, floorplanning, Cypress GPU placement, pad enclosure expansions, and TSX back-annotation.
   - Before reporting sign-off to Archy, Layout runs `verify_netlist_equivalence.py`.
   - If the auditor fails, Layout knows immediately that an unauthorized netlist change occurred and must revert to spatial-only adjustments.

3. **Stage 4 Sign-off (Archy)**:
   - Archy runs `verify_netlist_equivalence.py` as an automated gate condition before accepting the layout.
