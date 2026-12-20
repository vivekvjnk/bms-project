# TODO: BMS Monitor Module (`bms-monitor-module`)

## 1. Architectural Strategy & Guidelines
- **Scalable & Collaborative Abstraction**: In accordance with the system boundary and boundary alignment document, the assembly layer is solely responsible for defining physical interface connectors, harnesses, and inter-module cabling.
- **Generic Port Definition**: All module boundary interfaces (`CELL_TAP_0`–`CELL_TAP_16`, `BAT`, daisy chain, ancillary, and thermistors) MUST be exposed as generic `<port>` elements on `<subcircuit>` rather than hardcoding physical board-level connectors inside this module.

---

## 2. Worklist & Execution Tasks

### Phase 1: Port Connection & Netlist Binding Syntax
- [ ] **Fix `<subcircuit>` Port Selectors**:
  - Replace invalid string selectors in `<trace from="CELL_TAP_x" ...>` with valid tscircuit subcircuit port selectors (e.g., using `from=".CELL_TAP_x"` or `<port name="..." connectsTo={[...]} />`).
  - Resolve the `"Could not find port for selector"` errors for `BAT`, `CELL_TAP_0..16`, `COM_*`, and `NTC_*`.
- [ ] **Eliminate Dangling Traces & Undefined Ports**:
  - Remove dangling traces to `CELL_TAP_17`, `CELL_TAP_18`, `CELL_TAP_19`, and `CELL_TAP_20`. The 16-cell stack is strictly mapped from `CELL_TAP_0` (HV- / bottom reference) to `CELL_TAP_16` (top cell).
- [ ] **Reconcile Ground & Ancillary Ports (`bms-monitoring-module:INTF:003`)**:
  - Deduplicate redundant external ground exposures (`PAD` vs `GND_ANCILLARY`), retaining a single clean ground interface while tying thermal pad (pin 65) and reference ground pins (`AVSS`, `DVSS`, `CVSS`) internally.

### Phase 2: Interface Naming Alignment
- [ ] **Daisy Chain Port Standardisation (`bms-monitoring-module:NAME:001`)**:
  - Align daisy chain port naming conventions (`COM_HP`/`COM_HN`/`COM_LP`/`COM_LN` vs `COMHP`/`COMHN`/`COMLP`/`COMLN`) with assembly-level boundary contracts.

### Phase 3: PCB Placement & Autorouter Convergence
- [ ] **Resolve Capacity Autorouter Timeout**:
  - Assign explicit schematic (`schX`, `schY`) and PCB layout placement coordinates (`pcbX`, `pcbY` or organized layout groups) for dense passives (16x balancing resistors, 17x fuses, 16x RC filters, decoupling capacitors).
  - Eliminate the `oz ran out of iterations (capacity-autorouter@0.0.640)` failure.

### Phase 4: Module Harmonization & Workspace Consistency
- [ ] **Synchronize Root & Workspace Implementations**:
  - Reconcile `bms-monitor-module/bms-monitor-module.tsx` and `bms-monitor-module/Workspace/bms-monitor-module.tsx` so both reflect the updated `<subcircuit>` architecture.
- [ ] **Synchronize SCUD Documentation**:
  - Ensure `bms-monitor-module.scud` (Sections 3, 4, and 5) reflects the finalized generic ports, corrected netlists, and current consumption analysis.

### Phase 5: Verification & Stage 4 Gate Closure
- [ ] **Execute Inner-Loop Verification**:
  - Run circuit build and evaluation to verify:
    1. Zero TypeScript/compilation errors.
    2. Zero missing port selector errors.
    3. Zero dangling/missing traces on balancing resistors and isolation capacitors.
    4. Successful PCB autoroute and clean Circuit JSON output in `dist/`.
- [ ] **Log & Commit**:
  - Update `evaluation_results/eval.log` with clean execution pass.
