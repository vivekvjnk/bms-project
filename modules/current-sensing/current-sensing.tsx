import { AMC1301DWVR } from "./imports/AMC1301DWVR"
import { TLV6001IDBVR } from "./imports/TLV6001IDBVR"

interface ModuleProps {
  showAsSchematicBox?: boolean;
  name?: string;
  schX?: number;
  schY?: number;
}

/**
 * CurrentSensing Module
 * Measures pack current via an external shunt resistor using the AMC1301 isolated amplifier.
 * 
 * Port Mapping:
 * SRP_IN / SRN_IN: Kelvin sense connection to External Shunt.
 * VDD1 / GND1: Isolated supply domain (High-Voltage side).
 * ISOLATED_CURR_OUT: Conditioned single-ended analog output to MCU ADC.
 * VDD2 / GND2: Low-voltage supply domain (System Low-Voltage side).
 */
export const CurrentSensing = ({ name, schX, schY, showAsSchematicBox }:ModuleProps) => {
  return (
    <subcircuit exposeNets name={name} pcbX="0mm" pcbY="0mm" showAsSchematicBox={showAsSchematicBox} schX={schX} schY={schY}>
      {/* High-Voltage (HV) Side Ports */}
      <port name="SRP_IN" direction="left" connectsTo={["R1.pin1"]} />
      <port name="SRN_IN" direction="left" connectsTo={["R2.pin1"]} />
      <port name="VDD1" direction="left" connectsTo={["U2.pin1", "C7.pin1", "C10.pin1"]} />
      <port name="GND1" direction="left" connectsTo={["U2.pin4", "C7.pin2", "C10.pin2", "C4.pin2", "C8.pin2"]} />

      {/* Low-Voltage (LV) Side Ports */}
      <port name="ISOLATED_CURR_OUT" direction="right" connectsTo={["U3.pin1"]} />
      <port name="VDD2" direction="right" connectsTo={["U2.pin8", "U3.pin5", "C9.pin1", "C11.pin1"]} />
      <port name="GND2" direction="right" connectsTo={["U2.pin5", "U3.pin2", "C9.pin2", "C11.pin2"]} />

      {/* U2: Precision Isolated Amplifier */}
      <AMC1301DWVR
        name="U2" pcbX="-6.00mm" pcbY="-14.00mm" pcbRotation={0.0}
        schX="0mm"
        schY="0mm"
      />

      {/* U3: Signal Conditioning Buffer */}
      <TLV6001IDBVR
        name="U3" pcbX="-11.99mm" pcbY="-23.99mm" pcbRotation={180.0}
        schX="8mm"
        schY="0mm"
      />

      {/* Difference Amplifier Resistors (0.1% Tolerance) */}
      <resistor name="R3" pcbX="-4.82mm" pcbY="-3.74mm" pcbRotation={-90.0} layer="bottom" resistance="10k" footprint="0603" schX="6mm" schY="-1.5mm" />
      <resistor name="R4" pcbX="4.98mm" pcbY="-2.35mm" pcbRotation={-90.0} layer="bottom" resistance="10k" footprint="0603" schX="6mm" schY="1.5mm" />
      <resistor name="R5" pcbX="-0.21mm" pcbY="-13.22mm" pcbRotation={180.0} layer="bottom" resistance="8.06k" footprint="0603" schX="10mm" schY="-1.5mm" />
      <resistor name="R6" pcbX="-3.85mm" pcbY="-9.39mm" pcbRotation={-90.0} layer="bottom" resistance="8.06k" footprint="0603" schX="10mm" schY="1.5mm" />

      {/* VCM Bias Divider (VDD2 / 2) */}
      <resistor name="R7" pcbX="-7.04mm" pcbY="-9.96mm" pcbRotation={90.0} layer="bottom" resistance="100k" footprint="0603" schX="7mm" schY="3mm" />
      <resistor name="R8" pcbX="-10.25mm" pcbY="-8.16mm" pcbRotation={180.0} layer="bottom" resistance="100k" footprint="0603" schX="9mm" schY="3mm" />

      {/* Input Filter Resistors */}
      <resistor name="R1" pcbX="4.57mm" pcbY="-8.13mm" pcbRotation={180.0} layer="bottom" resistance="10" footprint="0603" schX="-6.67mm" schY="-1.5mm" />
      <resistor name="R2" pcbX="5.73mm" pcbY="-5.67mm" pcbRotation={180.0} layer="bottom" resistance="10" footprint="0603" schX="-6.67mm" schY="1.5mm" />

      {/* Input Filter Capacitors */}
      <capacitor name="C5" pcbX="4.57mm" pcbY="-10.22mm" pcbRotation={0.0} layer="bottom" capacitance="1nF" footprint="0603" schX="-3.33mm" schY="0mm" />
      <capacitor name="C4" pcbX="4.25mm" pcbY="-13.26mm" pcbRotation={-90.0} layer="bottom" capacitance="100pF" footprint="0603" schX="-3.33mm" schY="-3mm" />
      <capacitor name="C8" pcbX="5.93mm" pcbY="-13.31mm" pcbRotation={-90.0} layer="bottom" capacitance="100pF" footprint="0603" schX="-3.33mm" schY="3mm" />

      {/* HV Side Bypass Capacitors */}
      <capacitor name="C7" pcbX="-8.45mm" pcbY="-3.91mm" pcbRotation={90.0} layer="bottom" capacitance="0.1uF" footprint="0603" schX="-1mm" schY="-2.5mm" />
      <capacitor name="C10" pcbX="-10.11mm" pcbY="-3.95mm" pcbRotation={90.0} layer="bottom" capacitance="1.0uF" footprint="0603" schX="-2mm" schY="-2.5mm" />

      {/* LV Side Bypass Capacitors */}
      <capacitor name="C9" pcbX="-4.13mm" pcbY="9.66mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0603" schX="1mm" schY="2.5mm" />
      <capacitor name="C11" pcbX="-12.71mm" pcbY="-12.08mm" pcbRotation={180.0} layer="bottom" capacitance="10uF" footprint="0603" schX="2mm" schY="2.5mm" />

      {/* Connectivity: HV Domain Power internal nodes */}
      <trace name="VDD1_U2_C7" from="U2.pin1" to="C7.pin1" />
      <trace name="VDD1_C7_C10" from="C7.pin1" to="C10.pin1" />

      <trace name="GND1_U2_C7" from="U2.pin4" to="C7.pin2" />
      <trace name="GND1_C7_C10" from="C7.pin2" to="C10.pin2" />
      <trace name="GND1_C10_C4" from="C10.pin2" to="C4.pin2" />
      <trace name="GND1_C4_C8" from="C4.pin2" to="C8.pin2" />

      {/* Connectivity: LV Domain Power internal nodes */}
      <trace name="VDD2_U2_C9" from="U2.pin8" to="C9.pin1" />
      <trace name="VDD2_C9_C11" from="C9.pin1" to="C11.pin1" />
      <trace name="VDD2_C11_U3" from="C11.pin1" to="U3.pin5" />
      <trace name="VDD2_R7" from="C11.pin1" to="R7.pin1" />

      <trace name="GND2_U2_C9" from="U2.pin5" to="C9.pin2" />
      <trace name="GND2_C9_C11" from="C9.pin2" to="C11.pin2" />
      <trace name="GND2_C11_U3" from="C11.pin2" to="U3.pin2" />
      <trace name="GND2_R8" from="C11.pin2" to="R8.pin2" />
      <trace name="VCM_R8" from="R7.pin2" to="R8.pin1" />

      {/* Connectivity: Signal Conditioning Stage */}
      <trace name="U2_OUTP_R3" from="U2.pin7" to="R3.pin1" />
      <trace name="R3_U3_IN_P" from="R3.pin2" to="U3.pin3" />
      
      <trace name="VCM_R6" from="R7.pin2" to="R6.pin1" />
      <trace name="R6_U3_IN_P" from="R6.pin2" to="U3.pin3" />
      
      <trace name="U2_OUTN_R4" from="U2.pin6" to="R4.pin1" />
      <trace name="R4_U3_IN_N" from="R4.pin2" to="U3.pin4" />
      
      <trace name="R5_U3_IN_N" from="R5.pin1" to="U3.pin4" />
      <trace name="R5_U3_OUT" from="R5.pin2" to="U3.pin1" />


      {/* Connectivity: Input Signal Filter Network */}
      <trace name="INP_F_R1_U2" from="R1.pin2" to="U2.pin2" />
      <trace name="INP_F_U2_C5" from="U2.pin2" to="C5.pin1" />
      <trace name="INP_F_C5_C4" from="C5.pin1" to="C4.pin1" />

      <trace name="INN_F_R2_U2" from="R2.pin2" to="U2.pin3" />
      <trace name="INN_F_U2_C5" from="U2.pin3" to="C5.pin2" />
      <trace name="INN_F_C5_C8" from="C5.pin2" to="C8.pin1" />
    </subcircuit>
  )
}

export default CurrentSensing