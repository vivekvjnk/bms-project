# Assembly Netlist Wiring & Subcircuit Interconnect Patterns

This reference document defines standard tscircuit coding patterns for top-level multi-module assembly netlists in VHL.

## 1. Top-Level Assembly Boilerplate

Every assembly TSX file (`assemblies/<assembly>/<assembly>.tsx`) must follow this declarative netlist structure:

```tsx
import { BmsMonitorModule } from "modules/bms-monitor-module/bms-monitor-module"
import { HighVoltagePowerSupply } from "modules/high-voltage-power-supply/high-voltage-power-supply"
import { CurrentSensing } from "modules/current-sensing/current-sensing"
import { SwitchingCircuit } from "modules/switching_circuit/switching_circuit"
import { CommunicationBridge } from "modules/communication-bridge/communication-bridge"

export const PowerCircuit = () => (
  <board
    width="100mm"
    height="100mm"
    routingDisabled={false}
    autorouter="auto-local"
    routeRemaining={true}
  >
    {/* 1. Subcircuit Instantiations with Origin Locking */}
    <BmsMonitorModule name="BMM" pcbX="0mm" pcbY="0mm" />
    <HighVoltagePowerSupply name="HVPS" pcbX="0mm" pcbY="0mm" />
    <CurrentSensing name="CS" pcbX="0mm" pcbY="0mm" />
    <SwitchingCircuit name="SWC" pcbX="0mm" pcbY="0mm" />
    <CommunicationBridge name="CB" pcbX="0mm" pcbY="0mm" />

    {/* 2. External Edge Connectors & Mechanical Headers */}
    <pinheader name="J_CTRL" pinCount={13} pitch="2.54mm" schX={-3} schY={0} />

    {/* 3. Inter-Module Netlist Wiring with Dot-Prefixed Selectors */}
    <trace from=".BMM > .COM_HP" to=".CB > .COMHP_IN" />
    <trace from=".BMM > .COM_HN" to=".CB > .COMHN_IN" />
    <trace from=".HVPS > .VDD_12V_GATE" to=".SWC > .VDD_12V_GATE" />

    {/* 4. Board-Level Interconnect Netlist */}
    <trace from=".SWC > .PACK_NEG" to="net.PACK_NEG" />
    <trace from="net.PACK_NEG" to=".J_PACK_NEG > .pin1" />
  </board>
)
```

---

## 2. The 4 Core Netlist Invariants for Assembly TSX

### 1. Origin-Locking Invariant (`pcbX="0mm" pcbY="0mm"`)
- Without `pcbX="0mm" pcbY="0mm"`, `tscircuit` automatically computes a local bounding box center for child components and offsets the subcircuit group origin.
- **Rule**: Lock every subcircuit root with `pcbX="0mm" pcbY="0mm"`.

### 2. Dot-Prefixed Selector Invariant
- Tscircuit requires dot prefixes to disambiguate subcircuit ports from loose net labels:
  - Valid: `from=".BMM > .CELL_TAP_1"`
  - Valid: `connectsTo={[".BMM.BAT"]}`
  - Invalid: `from="BMM.CELL_TAP_1"` (causes `source_trace_not_connected_error`).

### 3. Concrete Pin Port Bindings (`connectsTo`)
- In subcircuit definitions, boundary ports must connect directly to a single component pin:
  - Valid: `<port name="HV_IN_NEG" connectsTo="LDO1.pin2" />`
  - Invalid: `<port name="HV_IN_NEG" connectsTo={["LDO1.pin2", "C1.pin2"]} />`
  - Multi-pin bindings fail to resolve a unique `pcb_port`, blocking parent autorouting.

### 4. Localized Passive Differential Filtering Topology
- In schematic netlists, connect differential bypass/filter passives directly across their partner passive pads:
  - Valid: `C_VC.pin1` to `R_VC.pin2`, and `C_VC.pin2` to `R_VC[prev].pin2`.
  - Invalid: Routing separate netlist lines across the board from each capacitor pad back to distant IC pins.
