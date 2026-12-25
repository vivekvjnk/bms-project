---
name: assembly-synthesis-workflow
description: Authoritative orchestrator Engineering Capability Package (ECP) for Assembly Archy (<assembly>_archy). Governs the 4-stage assembly synthesis lifecycle, integration architecture, SCUD and hardware IDL contract authoring, sequential A2A delegation to Assembly ANA and Assembly Layout, in-situ test point mining, and deterministic dual-metric gate auditing.
license: Apache-2.0
metadata:
  author: VHL-Team
  version: "2.0"
  category: cluster-orchestration
  tags:
    - ecp
    - workflow
    - assembly
    - stage-gates
    - orchestrator
    - archy
    - delegation
    - scud
    - idl-binding
    - physical-layout
    - gate-auditing
    - testpoint-synthesis
---

# Assembly Synthesis Workflow & Cluster Orchestration (ECP)

## Overview

The `assembly-synthesis-workflow` Engineering Capability Package (ECP) is the authoritative orchestrator playbook and toolsuite for **Assembly Archy (`<assembly>_archy`)**. Operating in the root assembly cluster, Assembly Archy directs the assembly triad using the **Hierarchical Orchestrator-Worker Pattern**:

- **Assembly Archy (`<assembly>_archy`) [Orchestrator]**: Owns the assembly architecture, authors the Shared Circuit Understanding Document (`<assembly>.scud`) and hardware IDL binding contract (`<assembly>.binding.pbtxt`), delegates tasks sequentially to specialist workers via `a2a_peer_call`, enforces deterministic stage-gates via bundled verification tools, and escalates to `system_architect`.
- **Assembly ANA (`<assembly>_ana`) [Worker]**: Assembly circuit synthesizer. Authors declarative tscircuit assembly code (`<assembly>.tsx`), instantiates submodules with origin-locking (`pcbX="0mm" pcbY="0mm"`), routes inter-module buses using dot-prefixed selectors, and manages local inner-loop electrical verification.
- **Assembly Layout (`<assembly>_layout`) [Worker]**: Physical PCB layout specialist. Governs board dimensioning, critical macro floorplanning, Cypress GPU wirelength optimization, discrete physical legalization, pad-enclosure expansions, and TSX back-annotation.

```text
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                      4 SEQUENTIAL STAGE GATES (Assembly Lifecycle)                     │
├────────────────────┬────────────────────┬─────────────────────────────┬────────────────┤
│ Stage 1 (Archy)    │ Stage 2 (ANA)      │ Stage 3 (Layout)            │ Stage 4        │
│ Integration SCUD   │ Board TSX Wiring   │ 5-Stage Physical Placement, │ Deterministic  │
│ & IDL Binding      │ & Bus Routing      │ Pad Enclosures, & TSX       │ Dual-Metric    │
│ Synthesis          │                    │ Back-Annotation             │ Gate Sign-Off  │
└────────────────────┴────────────────────┴─────────────────────────────┴────────────────┘
```

---

## Bundled Verification & Build Tools in `tools/`

Assembly Archy is equipped with dedicated, deterministic verification and compilation tools to bridge ANA's logical wiring and Layout's physical placement:

1. **`tools/build_circuit_json.py`**:
   - Resilient Circuit JSON compilation engine for Archy.
   - Bridges ANA's TSX wiring and Layout's physical coordinates into production-grade `circuit.json`.
   - Incorporates exponential backoff retries against EasyEDA / JLCPCB HTTP 429 supplier footprint fetch limits.
   - Enforces **Atomic Artifact Protection**: automatically snapshots the golden build before compilation, and restores it if an experimental build fails or yields 0 copper traces, protecting WebUI telemetry from corruption.
2. **`tools/verify_assembly_gates.py`**:
   - Programmatically verifies the **Dual-Metric Definition of Done** (`errors == 0` AND `pcb_traces >= min_traces`).
   - Detects and rejects objective-function gaming (`routingDisabled={true}`).
   - Enforces **Immutable Floorplan Anchors** (confirms external connectors/macros were not illegally shifted).
   - Audits required **Silkscreen Test Points** (`TP_*` markings on top layer).
3. **`tools/extract_candidate_testpoints.py`**:
   - Programmatically mines existing routed physical vias (`pcb_via`) matching target net names from `circuit.json`.
   - Generates ready-to-paste non-destructive `<silkscreentext ... />` JSX tags with compact font sizing (`0.6mm`).

---

## Stage Gate Specifications

### Stage 1: Integration Architecture, SCUD & IDL Binding Synthesis
- **Cognitive Owner**: `<assembly>_archy` (Direct Execution)
- **Input Space**:
  - `system-boundary.md` (Master external interfaces, power domains, system protection limits)
  - Constituent module contracts (`<module>.contract.pbtxt`)
  - Reference schematics or block diagrams (if provided)

#### Hierarchy of Truth
When documentation or design constraints conflict, resolve them using this absolute priority order:
1. **System Boundary Contracts:** Master system constraints, primary power domains, external ports, and galvanic domain boundaries (Absolute Law).
2. **Module Interface Definitions:** Published module contracts (`<module>.contract.pbtxt`), individual pinouts, absolute maximum ratings, IO voltages, and drive strengths.
3. **Baseline Reference Designs (Optional):** Example schematics or manufacturer evaluation boards (non-binding guidance).

#### Mandatory 5-Section `<assembly>.scud` Structure
Archy must author and maintain `<assembly>.scud` containing exactly these 5 sections in order:
1. `1. Assembly Overview & System Context`: System functional narrative, role of each submodule, master external interfaces.
2. `2. Architectural Deviations & Inter-Module Bridging Logic`: Technical justification for glue logic, level shifters, isolation barriers, pullups, and protection networks.
3. `3. Comprehensive Components Inventory (BOM)`: Unified inventory of constituent submodules, discrete assembly support components, and external pin headers/connectors.
4. `4. Topology, Interconnect & Signal/Power Flow`: Exact pin-to-pin mapping between submodules and external assembly connectors, power rail distribution, and isolation moats.
5. `5. Uncertainties, Engineering Assumptions & Risks`: Running log tracking ambiguous pin behaviors, unverified cross-module timing, or documentation gaps (No Silent Inference rule).

#### Hardware IDL Binding Gate (`<assembly>.binding.pbtxt`)
Archy must author `<assembly>.binding.pbtxt` defining all module instances, system-boundary bindings, and inter-module nets, then verify with:
```bash
python3 -m vhl_hardware_idl verify-binding <assembly>.binding.pbtxt
```
- **Definition of Done (Gate 1)**:
  1. `<assembly>.scud` exists and passes all 5-section requirements with 0 unresolved `IN_PROGRESS` tokens.
  2. `<assembly>.binding.pbtxt` passes deterministic verification (0 electrical mismatches, 0 power budget overruns, 0 unrouted ports, 0 galvanic domain violations).

---

### Stage 2: Assembly TSX Wiring Delegation
- **Cognitive Owner**: `<assembly>_archy` (Delegation & Gate Verification)
- **Assigned Worker**: `<assembly>_ana`
- **Archy Delegation Action**:
  Once Gate 1 is achieved, Archy dispatches board wiring to `<assembly>_ana` via `a2a_peer_call`:
  ```bash
  .agents/skills/a2a-peer-dialing/tools/a2a_peer_call send \
    --peer <assembly>_ana \
    --message "Synthesize top-level board TSX for assembly {{assemblyName}}. Ingest {{assemblyName}}.scud and {{assemblyName}}.binding.pbtxt. Instantiate all submodules and external connectors. Enforce Invariants: (1) Declare pcbX=\"0mm\" pcbY=\"0mm\" on all subcircuit instances to lock local origins to global board origin. (2) Use dot-prefixed selectors (e.g. .PORT_NAME) for all subcircuit port trace bindings. Autonomously verify with vhl-circuit-evaluator until decision: ACCEPT."
  ```
- **Definition of Done (Gate 2)**:
  1. `<assembly>.tsx` compiles cleanly with `tsci build`.
  2. All subcircuits have locked root origins (`pcbX="0mm" pcbY="0mm"`).
  3. Circuit evaluation returns `decision: ACCEPT` with 0 missing-trace errors.

---

### Stage 3: Autonomous Physical Placement Pipeline Delegation
- **Cognitive Owner**: `<assembly>_archy` (Delegation & Sign-off)
- **Assigned Worker**: `<assembly>_layout`
- **Archy Delegation Action**:
  Once Gate 2 is achieved, Archy dispatches the physical layout workflow to `<assembly>_layout` via `a2a_peer_call` with **explicit blast-radius boundaries**:
  ```bash
  .agents/skills/a2a-peer-dialing/tools/a2a_peer_call send \
    --peer <assembly>_layout \
    --message "Execute autonomous physical placement for assembly {{assemblyName}}. Invariants to enforce: (1) LOCKED ANCHORS: External edge connectors are FIXED and must NOT be moved. (2) Sizing: calculate_min_pcb_area.py on dist/{{assemblyName}}/circuit.json. (3) Macro Floorplan: lock critical anchors into circuit_floorplanned.json. (4) Cloud GPU Placement: run Cypress DREAMPlace GPU placement via '.agents/skills/cypress-pcb-placer/tools/run_placer.sh' (remote 'cypress_runtime:cypress_colab_runtime'). (5) Legalization: resolve_placement_conflicts.py and drc_layout_analyzer.py ensuring zero courtyard overlaps. (6) Back-Annotation: backannotate_to_tsx.py and verify 100% convergence via tsci build. Report telemetry back to {{assemblyName}}_archy."
  ```
- **Definition of Done (Gate 3)**:
  1. Exact zero courtyard overlaps across all layers (top, bottom, and plated through-holes).
  2. Exact zero board boundary violations.
  3. Critical domain isolation clearances (e.g. galvanic/high-voltage moats) strictly maintained.
  4. 100% of placed coordinates stamped into declarative TSX source files.
  5. Bit-perfect re-compilation via `tsci build`.

---

### Stage 4: In-Situ Test Point Synthesis & Dual-Metric Gate Auditing
- **Cognitive Owner**: `<assembly>_archy` (Direct Verification)
- **In-Situ Silkscreen Test Point Synthesis**:
  When testability probes are required (e.g., gate driver I/Os, power rails, SPI bus), Archy must **never** add physical test pads that disrupt copper netlists. Instead, run:
  ```bash
  python3 .agents/skills/assembly-synthesis-workflow/tools/extract_candidate_testpoints.py \
    --circuit-json dist/{{assemblyName}}/{{assemblyName}}/circuit.json \
    --nets CTRL_CHG CTRL_DSG 3V3 12V ISENSE
  ```
  Incorporate the generated `<silkscreentext ... fontSize="0.6mm" />` tags directly into `<assembly>.tsx`.

- **Programmatic Gate Verification**:
  Before reporting sign-off to `system_architect`, Archy must run:
  ```bash
  python3 .agents/skills/assembly-synthesis-workflow/tools/verify_assembly_gates.py \
    --circuit-json dist/{{assemblyName}}/{{assemblyName}}/circuit.json \
    --tsx assemblies/{{assemblyName}}/{{assemblyName}}.tsx \
    --min-traces 100
  ```
- **Definition of Done (Gate 4)**:
  1. `verify_assembly_gates.py` returns `[GATE VERDICT: PASSED / SIGN-OFF APPROVED]` (exit code `0`).
  2. `errors == 0` AND `pcb_traces >= min_traces` (positive physical traces verified).
  3. `routingDisabled` is `false`.
  4. All fixed edge-connector anchors match system mechanical stacking specs.

---

## Escalation & Diagnostic Protocols

### 1. The 3-Attempt Circuit Bounded Loop
- Archy allows `<assembly>_ana` or `<assembly>_layout` a maximum of **3 inner-loop attempts** to converge on clean builds.
- If errors persist after 3 attempts, Archy must intervene:
  - Check `circuit.json` error breakdown using pre-dispatch triage.
  - Check if child module interface ports lack single-pin `connectsTo` bindings.
  - Re-space conflicting passives or adjust placement constraints.

### 2. Platform Escalation to `system_architect`
- If a deterministic compiler failure (e.g., TypeError in `getSimpleRouteJsonFromCircuitJson`, autorouter solver crash, EasyEDA rate limit) reproduces across 2 iterations with valid TSX, Archy must halt worker retries and escalate to `system_architect` with:
  - Minimal reproduction snippet.
  - Stack trace / log extract.
  - Specific subcircuit and port ids involved.
