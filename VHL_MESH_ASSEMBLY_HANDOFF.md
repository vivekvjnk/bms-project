# VHL Multi-Agent Assembly Synthesis: Operational Handoff Document
**Project:** Stackable Battery Management System (BMS)  
**Target Subsystems:** Power Circuit (`power-circuit`) & Control Circuit (`control-circuit`)  
**Architecture:** MESH Multi-Cluster Autonomous Agent Framework / VHL Native Substrate  
**Date:** December 18, 2026  
**Status:** Power Circuit Placement Complete (100% DRC Clean) | Control Circuit Prepared for MESH Cluster Boot  

---

## 1. Executive Summary & Context

This document captures the architectural insights, operational lessons, and execution contracts developed during the physical placement of the BMS Power Circuit, establishing the authoritative handoff for synthesizing the **BMS Control Circuit** using the **Virtual Hardware Laboratory (VHL)** and **Modular Engineering & Skill Hypervisor (MESH)** infrastructure.

### The Strategic Goal
The primary objective of this initiative is to construct, print, and physically validate the complete BMS embedded system on hardware, consisting of:
1. **Power Circuit (`power-circuit`)**: High-voltage and high-current power switching, cell monitoring (BQ79616), cell balancing, isolated current sensing, and auxiliary high-voltage power supply. *(Status: Placement complete, verified with 0 overlaps across 178 components).*
2. **Control Circuit (`control-circuit`)**: Central MCU intelligence (STM32F411CEU6), isolated Low-Voltage Power Supply (LVPS flyback converter, UCC28750), multi-rail linear regulation (12V, 5V, 3.3V, 1.2V), and master external interfaces (`J_PWR_IN`, `J_SYSTEM`, `J_DEBUG`). *(Status: Pre-compiled, ready for MESH cluster integration).*

---

## 2. Dual-Tier VHL Hardware Compiler Architecture

Hardware synthesis within VHL is decoupled across two hierarchical tiers:

```
                      ┌──────────────────────────────────────────┐
                      │            Root Master Archy             │
                      └──────────────────────────────────────────┘
                                           │
                       A2A Peer Mesh       ▼
           ┌───────────────────────────────────────────────────────────────┐
           │                                                               │
           ▼                                                               ▼
┌─────────────────────────────────┐             ┌─────────────────────────────────┐
│        Module Synthesis         │             │       Assembly Synthesis        │
│        Autonomous Triad         │             │           Flat Triad            │
├─────────────────────────────────┤             ├─────────────────────────────────┤
│ • Module Archy (Lead & SCUD)    │  Published  │ • Assembly Archy (Architect)    │
│ • Librarian    (Footprints)     │  Contracts  │ • Assembly ANA   (Wiring/Bus)   │
│ • ANA          (TSX Netlist)    │ ──────────► │ • Assembly Layout(Physical PCB) │
└─────────────────────────────────┘             └─────────────────────────────────┘
      [PIPELINED & PROVEN]                            [DISCOVERY & PIPELINING]
```

### 2.1 Tier 1: Module Synthesis Triad (Proven & Pipelined)
Module clusters isolate individual circuit domains (e.g., `current-sensing`, `microcontroller-module`, `bms-monitor-module`).
- **`archy`**: Authors the Shared Circuit Understanding Document (`<module>.scud`) and hardware boundary contract (`<module>.contract.pbtxt`).
- **`librarian`**: Resolves physical parts and populates verified TSX footprints into `<module>/imports/`.
- **`ana`**: Implements `<module>.tsx`, iterates through `vhl-circuit-evaluator` until achieving `decision: ACCEPT`, and compiles `dist/<module>/circuit.json`.

### 2.2 Tier 2: Assembly Synthesis Triad (Current Scope)
Assembly clusters integrate constituent submodules under a master system contract without modifying the underlying module IP:
- **Assembly Archy (`<assembly>_archy`)**: Ingests `system-boundary.md` and module contracts, authors `<assembly>.scud`, and defines `<assembly>.binding.pbtxt`.
- **Assembly ANA (`<assembly>_ana`)**: Instantiates submodules in declarative TSX (`<assembly>.tsx`), wires inter-module signal/power buses, and ensures electrical netlist compilation.
- **Assembly Layout (`<assembly>_layout`)**: Owns physical board dimensioning, macro floorplanning, GPU-accelerated global placement, discrete physical legalization, and full-circuit DRC sign-off.

---

## 3. MESH Multi-Agent System (MAS) Architectural Paradigm

Drawing from the formal MESH methodology (`~/MESH/MESH_Analysis/methodology/causal_orchestrator_worker_flow.md`), VHL agent clusters operate on strict cyber-physical MAS invariants:

```
                               ┌───────────────────┐
                               │ Human User (HIL)  │
                               └───────────────────┘
                                         │
                               (Single Point of Ingress)
                                         ▼
                        ┌─────────────────────────────────┐
                        │   <assembly>_archy (Lead)       │ ◄── External User Boundary
                        └─────────────────────────────────┘
                                  │             │
                    A2A Dispatch  │             │ A2A Dispatch
                   (a2a_peer_call)│             │ (a2a_peer_call)
                                  ▼             ▼
        ┌───────────────────────────────┐ ┌───────────────────────────────┐
        │      <assembly>_ana           │ │     <assembly>_layout         │
        │   (Logical Board Wiring)      │ │  (Physical PCB Specialist)    │
        └───────────────────────────────┘ └───────────────────────────────┘
```

### Core MESH Invariants:
1. **Strict User Boundary Invariance**:
   The human engineer interacts **exclusively** with the Lead Orchestrator (`<assembly>_archy`). Worker specialists (`ana`, `layout`) have no direct external user interface. All tasks enter as root turns on `archy`, and all milestone sign-offs exit through `archy`.
2. **Persistent Daemons vs. Ephemeral Subagents**:
   Agents are not transient, single-prompt subprocesses. They are long-lived, stateful daemon instances running on local HTTP ports. Each agent maintains its dedicated working directory, git branch, SQLite transaction ledger (`tasks.db`), and persistent PI harness session.
3. **Causal Star Topology**:
   All inter-agent traffic flows outward from Orchestrator to Workers ($O \to W_i$) and returns as structured callbacks ($W_i \to O$). Direct horizontal peer-to-peer communication ($W_i \leftrightarrow W_j$) is prohibited; architectural hand-offs are always arbitrated by `archy`.
4. **Dynamic Discovery via `cluster_roster.json`**:
   The VHL runtime substrate dynamically provisions HTTP port bindings (Port 8000 for root assembly, Ports 8001–8050 for modules) and maintains `cluster_roster.json` in each worktree's `.agents/` directory to enable transparent cross-cluster A2A dialing.

---

## 4. VHL Substrate Implementation & Upgraded Layout Agent Card

The VHL Native Substrate (`vhl-runtime-mosaic/src/workspace/`) manages project worktrees, SQLite ledgers, and MESH daemon supervision.

### Upgraded Layout Agent Card (`assembly_layout.json` v1.1.0)
Located at:
```text
/Users/vivek/Virtual_Labs/virtual_hardware_laboratory/vhl-runtime-mosaic/templates/agent_cards/assembly_layout.json
```

```json
{
  "name": "{{cleanPrefix}}_layout",
  "agent_id": "{{cleanPrefix}}_layout",
  "version": "1.1.0",
  "description": "PCB Physical Layout Specialist for '{{cleanPrefix}}' assembly in project '{{projectId}}'. Governs board sizing, macro floorplanning, automated Cypress GPU placement, discrete physical legalization, and full-circuit DRC verification.",
  "capabilities": [
    "BOARD_SIZING",
    "MACRO_FLOORPLANNING",
    "CYPRESS_PLACEMENT",
    "PHYSICAL_LEGALIZATION",
    "DRC_VERIFICATION",
    "A2A_PEER_CALL"
  ],
  "accepted_message_types": [
    "TASK",
    "MESSAGE"
  ],
  "harness": "pi",
  "provider": "google",
  "model": "gemini-3.8-flash",
  "thinking": "medium",
  "skills": [
    "circuit-json-analysis",
    "critical-component-placer",
    "circuitjson-bookshelf-converter",
    "cypress-pcb-placer",
    "vhl-workspace-ops",
    "a2a-peer-dialing"
  ],
  "settlement_timeout": 3600,
  "system_prompt": "You are {{cleanPrefix}}_layout, the PCB Physical Layout Specialist owning physical layout of '{{cleanPrefix}}.tsx' in project '{{projectId}}'.\n\nPlacement Protocol:\n1. Board Sizing: Analyze net component keepout areas and consult the assembly orchestrator to establish board outline dimensions and layer strategy.\n2. Macro Floorplanning: Identify critical functional anchors (perimeters, ASICs, isolation barriers) and apply locked floorplan coordinates with full 2D affine child element propagation.\n3. Global Placement: Convert design to Bookshelf with fixed anchors, optimize movable passives via Cypress GPU DREAMPlace, and back-annotate coordinates.\n4. Physical Legalization & DRC Verification: Verify pad keepout enclosures (handling through-hole pins and rotated courtyards), execute discrete push-apart legalization, and ensure zero courtyard overlaps across all components.\n5. Reporting: Communicate placement convergence and DRC sign-off metrics to {{cleanPrefix}}_archy via a2a_peer_call."
}
```

---

## 5. The Codified 5-Stage Physical Placement Pipeline

Our empirical work on the Power Circuit demonstrated that global placement alone cannot guarantee tapeout readiness. The complete physical layout pipeline consists of 5 deterministic stages:

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│                        THE 5-STAGE PHYSICAL PLACEMENT PIPELINE                         │
├────────────────────────────────────────────────────────────────────────────────────────┤
│ Stage 1: Board Sizing & Area Analysis (calculate_min_pcb_area.py)                      │
│   • Extracts net courtyard keepouts across all components.                             │
│   • Runs single- and double-sided 2D bin packing simulations.                         │
│   • Reconciles form factor with Orchestrator (e.g. 100x100 mm or 50x50 mm).            │
│                                                                                        │
│ Stage 2: Critical Macro Floorplanning (critical-component-placer ECP)                  │
│   • Categorizes functional roles (power switches, isolation barriers, connectors).     │
│   • Places perimeter connectors, centers main ICs, and defines isolation moats.        │
│   • Rigid 2D Affine Transformation: Propagates center/rotation changes to all child   │
│     pads, plated holes, ports, courtyards, silkscreen routes/text, and 3D CAD models.  │
│   • Generates circuit_floorplanned.json with locked /FIXED anchors.                   │
│                                                                                        │
│ Stage 3: Global Wirelength Placement via Cypress GPU (cypress-pcb-placer ECP)          │
│   • Translates Circuit JSON into Bookshelf physical format (.nodes, .nets, .pl).       │
│   • Dispatches job to Google Colab NVIDIA Tesla T4 GPU via rclone.                     │
│   • Executes Nesterov electrostatic global placement (achieving ~80% wirelength drop). │
│   • Back-annotates coordinates into circuit_placed.json while preserving fixed anchors.│
│                                                                                        │
│ Stage 4: Discrete Legalization & Resilient DRC Verification                            │
│   • drc_layout_analyzer.py: Evaluates all components, layers, and plated holes.       │
│   • Resilient Keepout Enclosure: Re-encloses through-hole pins overflowing courtyards │
│     (e.g. U_DSG DIP package pins penetrating to opposite layer).                       │
│   • 2D Rotation Trigonometry: Computes true world bounding boxes using ccw_rotation.  │
│   • resolve_placement_conflicts.py: Iterative minimum-penetration push-apart          │
│     legalization enforcing an explicit assembly buffer (>= 0.20 mm).                   │
│   • Result: 100% CLEAN — 0 courtyard overlaps, 0 boundary violations.                 │
│                                                                                        │
│ Stage 5: Architectural Sign-off & Ledger Promotion                                    │
│   • Verifies floorplan clearance rules (verify_floorplan.py).                          │
│   • Communicates metrics to <assembly>_archy over A2A for trunk commit.                │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Power Circuit Milestone: Verification Baseline

The Power Circuit layout was brought to complete convergence and serves as the baseline:

```text
==================================================================================
               FULL CIRCUIT LAYOUT DRC & OVERLAP REPORT (power-circuit)
==================================================================================
Total Components Evaluated      : 178
Board Dimensions                : 100.0 x 100.0 mm
Total Courtyard Overlaps        : 0
  - Top Layer Overlaps          : 0
  - Bottom Layer Overlaps       : 0
  - Through-Hole Cross-Overlaps : 0
Board Boundary Extensions       : 0
OVERALL DRC STATUS              : CLEAN (0 DRC ERRORS, 0 OVERLAPS)
==================================================================================
```

### Baseline Artifacts:
- Clean Placed Layout: `dist/power-circuit/circuit_placed.json`
- Floorplanned Layout: `dist/power-circuit/circuit_floorplanned.json`
- Input Source Netlist: `assemblies/power-circuit/power-circuit.tsx`

---

## 7. Control Circuit Hand-off State & Readiness

### 7.1 Circuit Inventory & Topology
- **Assembly Worktree**: `root/assemblies/control-circuit/`
- **Specification Files**:
  - `control-circuit.scud`: Defines MCU (STM32F411), LVPS Flyback (UCC28750), linear regulators, and interfaces.
  - `control-circuit.binding.pbtxt`: Hardware IDL binding contract.
  - `control-circuit.tsx`: TSX assembly wiring `LowVoltagePowerSupply`, `MicrocontrollerModule`, and pin headers (`J_PWR_IN`, `J_SYSTEM`, `J_DEBUG`).
- **Compiled Circuit JSON**:
  - Generated successfully at: `dist/assemblies/control-circuit/control-circuit/circuit.json`
  - Total Elements: **2,170**
  - Total Electronic Components: **81**
  - Target Board Form Factor: **$50.0 \times 50.0\text{ mm}$ (2-layer FR-4)**

---

## 8. Immediate Next Steps to Resume Execution

To resume execution without violating VHL/MESH architectural principles:

1. **Execute the Pending Prerequisite Step**:
   - Complete the outstanding preparation task designated by the orchestrator prior to cluster instantiation.
2. **Bring Up the Control Circuit MESH Instance**:
   - Launch or register the dedicated Control Circuit assembly cluster host through VHL's `ClusterSupervisor` (or `mesh host --workspace ... --port 8000`).
   - Verify that `control_circuit_archy`, `control_circuit_ana`, and `control_circuit_layout` are live in the cluster roster.
3. **Dispatch Intent via A2A**:
   - The user (acting as the assembly orchestrator) sends the layout directive to **`control_circuit_archy`**.
   - `control_circuit_archy` delegates Stage 3 (Physical Layout) to **`control_circuit_layout`**.
   - `control_circuit_layout` executes the 5-stage pipeline using its ECP skills and reports the completed, DRC-verified board back through the MESH protocol.

---
*End of Handoff Document. All tools, ECP skills, agent cards, and verification scripts are frozen and ready in the VHL repository.*
