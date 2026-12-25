---
name: assembly-circuit-synthesizer
description: Authoritative Engineering Capability Package (ECP) for Assembly ANA (<assembly>_ana). Governs top-level multi-module assembly netlist wiring in tscircuit, subcircuit instantiation with origin locking, dot-prefixed bus connectivity, single-pin port resolution, and pre-flight TSX netlist linting.
license: Apache-2.0
metadata:
  author: VHL-Team
  version: "1.0"
  category: assembly-synthesis
  tags:
    - ecp
    - assembly
    - ana
    - netlist-wiring
    - tscircuit
    - subcircuits
    - origin-locking
    - linter
---

# Assembly Circuit Synthesizer (ECP)

## Overview

The `assembly-circuit-synthesizer` Engineering Capability Package (ECP) provides the authoritative synthesis patterns, coding conventions, architectural invariants, and pre-flight verification tools for **Assembly ANA (`<assembly>_ana`)**.

### Operational Role & Boundaries
- **Worker in Assembly Cluster**: Assembly ANA operates under the direct orchestration of **Assembly Archy (`<assembly>_archy`)**.
- **Deliverable**: Declarative top-level netlist implementation strictly in `assemblies/<assembly>/<assembly>.tsx`.
- **Schematic & Netlist Focus**: ANA owns the logical wiring, subcircuit imports, inter-module buses, and electrical netlist connectivity.
- **Strict Non-Ownership**: ANA does **not** determine physical component coordinates (`pcbX`, `pcbY`), physical keepouts, copper track widths, via locations, or DRC clearances (owned by `<assembly>_layout`). ANA does **not** manage final production `dist/` promotion (owned by `<assembly>_archy`).

---

## Bundled Verification Tools in `tools/`

1. **`tools/lint_assembly_tsx.py`**:
   - Deterministic pre-flight netlist invariant auditor. Run before compiling or reporting to Archy:
     ```bash
     python3 .agents/skills/assembly-circuit-synthesizer/tools/lint_assembly_tsx.py assemblies/{{assemblyName}}/{{assemblyName}}.tsx
     ```
   - Checks:
     - Confirms all subcircuit instances declare `pcbX="0mm" pcbY="0mm"` (origin locking).
     - Confirms subcircuit port selectors use proper dot prefixes.
     - Confirms `routingDisabled` is `false`.

---

## Core Assembly Synthesis Lifecycle

```text
[Receive Stage 2 Task from Archy]
  (Ingest <assembly>.scud and <assembly>.binding.pbtxt)
           │
           ▼
[Step 1: Top-Level Board Scaffolding]
  (Define <board> with width, height, autorouter="auto-local", routeRemaining={true})
           │
           ▼
[Step 2: Subcircuit Module Instantiations]
  (Import module blocks and instantiate with mandatory pcbX="0mm" pcbY="0mm")
           │
           ▼
[Step 3: External Header & Connector Declarations]
  (Declare board edge connectors J_* as defined in system boundary)
           │
           ▼
[Step 4: Inter-Module Netlist Wiring]
  (Wire inter-subcircuit buses and net connections using dot-prefixed selectors)
           │
           ▼
[Step 5: Pre-Flight Linting & Tier 1 Inner Evaluation]
  (Run lint_assembly_tsx.py -> Run circuit_evaluator -> Self-heal up to 3 attempts)
           │
           ▼
[Step 6: Report Completion to Archy via a2a_peer_call]
```

---

## The 4 Core Assembly Netlist Invariants

For detailed code patterns, see [references/assembly_wiring_patterns.md](references/assembly_wiring_patterns.md).

### 1. Subcircuit Root Origin-Locking
Every imported subcircuit module instantiated on the board must explicitly set `pcbX="0mm" pcbY="0mm"`:
```tsx
<BmsMonitorModule name="BMM" pcbX="0mm" pcbY="0mm" />
<HighVoltagePowerSupply name="HVPS" pcbX="0mm" pcbY="0mm" />
```

### 2. Dot-Prefixed Hierarchical Selectors
When routing netlist traces between subcircuits, always use dot-prefixed selectors:
```tsx
<trace from=".BMM > .COM_HP" to=".CB > .COMHP_IN" />
```

### 3. Single-Pin Subcircuit Port Bindings
In subcircuit boundary definitions, ports must bind to exactly one component pin:
```tsx
<port name="HV_IN_NEG" connectsTo="LDO1.pin2" />
```

### 4. Localized Passive Differential Filtering Topology
In schematic netlists, wire differential filter passives ($C_{VC}$) directly across adjacent filter resistors ($R_{VC}.\text{pin2}$), never routing long-haul traces back to IC pins.

---

## Inner-Loop Verification & Escalation Rules

1. **Autonomous Inner Loop**:
   - Run `tools/lint_assembly_tsx.py` on the edited file.
   - Run `circuit_evaluator evaluate assemblies/<assembly>/<assembly>.tsx --json`.
   - Self-heal syntax, missing imports, or missing trace tags within **$\le 3$ inner iterations**.
2. **Mandatory Escalation to Archy**:
   - If 3 consecutive iterations fail to resolve netlist errors.
   - If SCUD Section 4 contains conflicting or ambiguous pin mappings.
   - If a compiler substrate bug reproduces across 2 iterations.
