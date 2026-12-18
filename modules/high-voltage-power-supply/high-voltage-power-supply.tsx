import { UCC28881DR } from "./imports/UCC28881DR"
import { STTH1R06 } from "./imports/STTH1R06"
import { MMSZ5232B } from "./imports/MMSZ5232B"
import { ZECD43_102K } from "./imports/ZECD43_102K"
import { L78L05ACD13TR } from "./imports/L78L05ACD13TR"

interface ModuleProps {
  name?: string;
  schX?: number;
  schY?: number;
  showAsSchematicBox?: boolean;
}

export const HighVoltagePowerSupply = ({ name, schX, schY, showAsSchematicBox }:ModuleProps) => (
  <subcircuit exposeNets name={name} pcbX="0mm" pcbY="0mm" showAsSchematicBox={showAsSchematicBox} schX={schX} schY={schY}>
    {/* Ports replacing physical pinheaders */}
    <port name="HV_IN_POS" direction="left" connectsTo={["F1.pin1"]} />
    <port name="HV_IN_NEG" direction="left" connectsTo={["C1.pin2", "C2.pin2", "D4.anode", "C5.pin2", "D5.anode"]} />
    <port name="VDD_12V_GATE" direction="right" connectsTo={["L2.pin2", "C5.pin1", "D3.anode", "D5.cathode"]} />
    <port name="VDD1_5V" direction="right" connectsTo={["LDO1.pin1"]} />

    {/* Primary Controller */}
    <UCC28881DR name="U1" pcbX="5.03mm" pcbY="-20.00mm" pcbRotation={0.0} schX={17} schY={0} />

    {/* Input Stage: Fuse, Reverse Polarity Protection, and LC Filter (C1-L1-C2) */}
    <fuse name="F1" pcbX="7.00mm" pcbY="-28.00mm" pcbRotation={0.0} footprint="0603" currentRating="0.5A" schX={2} schY={4} />
    <STTH1R06 name="D_IN" pcbX="-9.28mm" pcbY="-37.99mm" pcbRotation={90.0} schX={4} schY={4} />
    <capacitor name="C1" pcbX="7.00mm" pcbY="-38.00mm" pcbRotation={0.0} capacitance="10uF" voltageRating="400V" footprint="kicad:Capacitor_THT/C_Radial_D12.5mm_H20.0mm_P5.00mm" schX={6} schY={4} />
    <ZECD43_102K name="L1" pcbX="-2.99mm" pcbY="-38.00mm" pcbRotation={-90.0} schX={9} schY={4} />
    <capacitor name="C2" pcbX="21.00mm" pcbY="-39.00mm" pcbRotation={0.0} capacitance="10uF" voltageRating="400V" footprint="kicad:Capacitor_THT/C_Radial_D12.5mm_H20.0mm_P5.00mm" schX={12} schY={4} />

    {/* Power Stage Components: Freewheeling Diode, Buck Inductor, Output Filter, and Zener Clamp */}
    <STTH1R06 name="D4" pcbX="-3.50mm" pcbY="-23.83mm" pcbRotation={180.0} schX={15} schY={3} />
    <inductor name="L2" pcbX="-3.55mm" pcbY="-30.97mm" pcbRotation={-90.0} inductance="1mH" footprint="kicad:Inductor_THT/L_Radial_D7.0mm_P3.00mm" schX={17} schY={3} />
    <capacitor name="C5" pcbX="5.00mm" pcbY="-7.00mm" pcbRotation={0.0} capacitance="330uF" voltageRating="25V" footprint="kicad:Capacitor_SMD/CP_Elec_6.3x7.7" schX={19} schY={3} />
    {/* 13V Zener Diode in SOD-123 package for 12V rail overvoltage protection */}
    <MMSZ5232B name="D5" pcbX="-2.99mm" pcbY="-5.01mm" pcbRotation={180.0} schX={21} schY={3} /> {/* Note: parameter/part number updated in BOM to 13V Zener */}

    {/* Feedback Loop Components: Rectifier Diode, Smoothing Cap, and Resistor Divider */}
    <STTH1R06 name="D3" pcbX="-3.31mm" pcbY="1.17mm" pcbRotation={180.0} schX={15} schY={-2} />
    <capacitor name="C4" pcbX="-9.27mm" pcbY="-5.00mm" pcbRotation={180.0} capacitance="15nF" voltageRating="100V" footprint="0805" schX={17} schY={-2} />
    <resistor name="R3" pcbX="-3.00mm" pcbY="5.98mm" pcbRotation={0.0} resistance="110k" tolerance="1%" footprint="0805" schX={19} schY={-2} />
    <resistor name="R4" pcbX="-10.10mm" pcbY="2.58mm" pcbRotation={90.0} resistance="10.0k" tolerance="1%" footprint="0805" schX={21} schY={-2} />

    {/* VDD pin decoupling and Local 5V LDO for VDD1 */}
    <capacitor name="C_VDD" pcbX="15.00mm" pcbY="-30.00mm" pcbRotation={180.0} capacitance="0.1uF" voltageRating="16V" footprint="0603" schX={17} schY={2} />
    <L78L05ACD13TR name="LDO1" pcbX="-14.81mm" pcbY="-12.00mm" pcbRotation={0.0} schX={23} schY={0} />

    {/* 1. HV Input Stage Connections */}
    <trace name="t_fuse_diode" path={["F1.pin2", "D_IN.anode"]} />
    <trace name="t_diode_c1" path={["D_IN.cathode", "C1.pin1"]} />
    <trace name="t_c1_l1" path={["C1.pin1", "L1.pin1"]} />
    <trace name="t_l1_c2" path={["L1.pin2", "C2.pin1"]} />
    <trace name="t_c2_hvin" path={["C2.pin1", "U1.HVIN"]} />
    <trace name="t_hvin_drain" path={["U1.HVIN", "U1.DRAIN"]} />
    
    {/* 2. GND_HV / HV- Return Connections */}
    <trace name="t_gnd_hv_1" path={["C1.pin2", "C2.pin2"]} />
    <trace name="t_gnd_hv_2" path={["C2.pin2", "D4.anode"]} />
    <trace name="t_gnd_hv_3" path={["D4.anode", "C5.pin2"]} />
    <trace name="t_gnd_hv_4" path={["C5.pin2", "D5.anode"]} />

    {/* 3. Switch Node (U1 SOURCE / GND) Connections */}
    {/* In High-Side Buck, IC GND pins are connected to the switch node */}
    <trace name="t_switch_1" path={["U1.GND1", "U1.GND2"]} />
    <trace name="t_switch_2" path={["U1.GND2", "L2.pin1"]} />
    <trace name="t_switch_3" path={["L2.pin1", "D4.cathode"]} />

    {/* 4. Output Stage (VDD12V & LDO VDD1) Connections */}
    <trace name="t_vout_1" path={["L2.pin2", "C5.pin1"]} />
    <trace name="t_vout_2" path={["C5.pin1", "D3.anode"]} />
    <trace name="t_vout_3" path={["D3.anode", "D5.cathode"]} />
    <trace name="t_ldo_in" path={["L2.pin2", "LDO1.pin8"]} />
    <trace name="t_ldo_gnd_1" path={["LDO1.pin2", "C1.pin2"]} />
    <trace name="t_ldo_gnd_2" path={["LDO1.pin3", "C1.pin2"]} />
    <trace name="t_ldo_gnd_3" path={["LDO1.pin6", "C1.pin2"]} />
    <trace name="t_ldo_gnd_4" path={["LDO1.pin7", "C1.pin2"]} />

    {/* 5. Feedback Loop Connections */}
    <trace name="t_feedback_1" path={["D3.cathode", "C4.pin1"]} />
    <trace name="t_feedback_2" path={["C4.pin1", "R3.pin1"]} />
    <trace name="t_fb_node_1" path={["R3.pin2", "R4.pin1"]} />
    <trace name="t_fb_node_2" path={["R4.pin1", "U1.FB"]} />
    <trace name="t_fb_node_3" path={["R4.pin2", "U1.GND1"]} />
    <trace name="t_c4_gnd" path={["C4.pin2", "U1.GND1"]} />

    {/* 6. VDD decoupling internal connections */}
    <trace name="t_vdd_decouple" path={["U1.VDD", "C_VDD.pin1"]} />
    <trace name="t_vdd_gnd" path={["C_VDD.pin2", "U1.GND1"]} />
  </subcircuit>
)

export default HighVoltagePowerSupply