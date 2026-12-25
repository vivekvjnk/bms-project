import React from "react";
import { CRSS042N10N } from "./imports/CRSS042N10N";
import { TLP250_F_ } from "./imports/TLP250_F_";

interface ModuleProps {
  showAsSchematicBox?: boolean;
  name?: string;
  schX?: number;
  schY?: number;
}

export const SwitchingCircuit = ({ name, schX, schY, showAsSchematicBox }: ModuleProps) => {
  return (
    <subcircuit exposeNets name={name} pcbX="0mm" pcbY="0mm" showAsSchematicBox={showAsSchematicBox} schX={schX} schY={schY}>
      {/* External Ports */}
      <port name="BAT_NEG" direction="left" connectsTo="R_SHUNT.pin2" />
      <port name="PACK_NEG" direction="right" connectsTo="Q1.pin3" />
      <port name="SRP" direction="right" connectsTo="R_FILTER_SRP.pin2" />
      <port name="SRN" direction="right" connectsTo="R_FILTER_SRN.pin2" />
      <port name="VDD_12V_GATE" direction="left" connectsTo="U_CHG.pin8" />
      <port name="GND_B" direction="left" connectsTo="U_CHG.pin5" />
      <port name="GND_LV" direction="left" connectsTo="U_CHG.pin3" />
      <port name="CTRL_CHG" direction="left" connectsTo="U_CHG.pin2" />
      <port name="CTRL_DSG" direction="left" connectsTo="U_DSG.pin2" />

      {/* Gate Drivers */}
      <TLP250_F_ name="U_CHG" pcbX="5.00mm" pcbY="26.00mm" pcbRotation={0.0} schX="-9" schY="-5" />
      <TLP250_F_ name="U_DSG" pcbX="5.00mm" pcbY="8.00mm" pcbRotation={0.0} schX="-9" schY="5" />

      {/* Driver Decoupling Capacitors (10uF & 0.1uF 0805 25V) */}
      <capacitor name="C_BULK_CHG" pcbX="5.00mm" pcbY="32.00mm" pcbRotation={0.0} layer="bottom" capacitance="10uF" voltage="25V" footprint="0805" maxDecouplingTraceLength={60} schX="-11" schY="-7" />
      <capacitor name="C_BYP_CHG" pcbX="10.00mm" pcbY="32.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" voltage="25V" footprint="0805" maxDecouplingTraceLength={60} schX="-11" schY="-4" />
      <capacitor name="C_BULK_DSG" pcbX="5.00mm" pcbY="2.00mm" pcbRotation={0.0} layer="bottom" capacitance="10uF" voltage="25V" footprint="0805" maxDecouplingTraceLength={60} schX="-11" schY="3" />
      <capacitor name="C_BYP_DSG" pcbX="10.00mm" pcbY="2.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" voltage="25V" footprint="0805" maxDecouplingTraceLength={60} schX="-11" schY="6" />

      {/* MOSFET Array (CHG: Q1-Q4, DSG: Q5-Q8) */}
      <CRSS042N10N name="Q1" pcbX="18.00mm" pcbY="36.00mm" pcbRotation={90.0} schX="2" schY="-8" />
      <CRSS042N10N name="Q2" pcbX="18.00mm" pcbY="18.00mm" pcbRotation={90.0} schX="2" schY="-6" />
      <CRSS042N10N name="Q3" pcbX="18.00mm" pcbY="0.00mm" pcbRotation={90.0} schX="2" schY="-4" />
      <CRSS042N10N name="Q4" pcbX="18.00mm" pcbY="-18.00mm" pcbRotation={90.0} schX="2" schY="-2" />
      <CRSS042N10N name="Q5" pcbX="34.00mm" pcbY="36.00mm" pcbRotation={90.0} schX="2" schY="2" />
      <CRSS042N10N name="Q6" pcbX="34.00mm" pcbY="18.00mm" pcbRotation={90.0} schX="2" schY="4" />
      <CRSS042N10N name="Q7" pcbX="34.00mm" pcbY="0.00mm" pcbRotation={90.0} schX="2" schY="6" />
      <CRSS042N10N name="Q8" pcbX="34.00mm" pcbY="-18.00mm" pcbRotation={90.0} schX="2" schY="8" />

      {/* Common Gate Resistors */}
      <resistor name="R_GATE_CHG" pcbX="14.00mm" pcbY="26.00mm" pcbRotation={0.0} layer="bottom" resistance="330ohm" footprint="0603" schX="-4" schY="-6" schRotation="0" />
      <resistor name="R_GATE_DSG" pcbX="14.00mm" pcbY="8.00mm" pcbRotation={0.0} layer="bottom" resistance="330ohm" footprint="0603" schX="-4" schY="4" schRotation="0" />

      {/* Gate-Source Pull-down Resistors (5.1Mohm) */}
      <resistor name="R_PD_CHG" pcbX="15.00mm" pcbY="29.00mm" pcbRotation={0.0} layer="bottom" resistance="5.1Mohm" footprint="0603" schX="4" schY="-6" schRotation="0" />
      <resistor name="R_PD_DSG" pcbX="15.00mm" pcbY="20.00mm" pcbRotation={0.0} layer="bottom" resistance="5.1Mohm" footprint="0603" schX="4" schY="4" schRotation="0" />

      {/* Current Sense Shunt */}
      <resistor name="R_SHUNT" pcbX="34.00mm" pcbY="-32.00mm" pcbRotation={0.0} layer="bottom" resistance="1mohm" footprint="2512" schX="2" schY="-10" />
      
      {/* Current Sense Filter (Kelvin-aligned to R_SHUNT pad orientation) */}
      <resistor name="R_FILTER_SRP" pcbX="37.00mm" pcbY="-27.00mm" pcbRotation={0.0} layer="bottom" resistance="100ohm" footprint="0603" schX="0" schY="-10" schRotation="270" />
      <capacitor name="C_FILTER_SRP" pcbX="37.00mm" pcbY="-25.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" footprint="0603" schX="0" schY="-11" schRotation="270" />
      <resistor name="R_FILTER_SRN" pcbX="31.00mm" pcbY="-27.00mm" pcbRotation={0.0} layer="bottom" resistance="100ohm" footprint="0603" schX="5" schY="-10" schRotation="270" />
      <capacitor name="C_FILTER_SRN" pcbX="31.00mm" pcbY="-25.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" footprint="0603" schX="5" schY="-11" schRotation="270" />

      {/* Connections */}
      {/* Gate Transition Vias (Top to Bottom Layer) */}
      <via name="VIA_Q1_G" pcbX="11.00mm" pcbY="29.67mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q2_G" pcbX="11.00mm" pcbY="11.67mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q3_G" pcbX="11.00mm" pcbY="-6.33mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q4_G" pcbX="11.00mm" pcbY="-24.33mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />

      <via name="VIA_Q5_G" pcbX="27.50mm" pcbY="29.67mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q6_G" pcbX="27.50mm" pcbY="11.67mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q7_G" pcbX="27.50mm" pcbY="-6.33mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q8_G" pcbX="27.50mm" pcbY="-24.33mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="top" toLayer="bottom" />

      {/* Gate Drive Traces */}
      <trace name="TR_CHG_DRV_GATE" from="U_CHG.pin6" to="R_GATE_CHG.pin1" />
      <trace name="TR_CHG_GATE_RES" from="R_GATE_CHG.pin2" to="VIA_Q1_G.bottom" />
      <trace name="TR_DSG_DRV_GATE" from="U_DSG.pin6" to="R_GATE_DSG.pin1" />
      <trace name="TR_DSG_GATE_RES" from="R_GATE_DSG.pin2" to="VIA_Q5_G.bottom" />

      {/* Parallel MOSFET Gates: Deterministic Straight-Line Escapes & Bottom Distribution Buses */}
      {/* CHG Gates */}
      <trace name="TR_Q1_G_DOG" from="Q1.pin1" to="VIA_Q1_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q2_G_DOG" from="Q2.pin1" to="VIA_Q2_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q3_G_DOG" from="Q3.pin1" to="VIA_Q3_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q4_G_DOG" from="Q4.pin1" to="VIA_Q4_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_CHG_G_B12" from="VIA_Q1_G.bottom" to="VIA_Q2_G.bottom" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_CHG_G_B23" from="VIA_Q2_G.bottom" to="VIA_Q3_G.bottom" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_CHG_G_B34" from="VIA_Q3_G.bottom" to="VIA_Q4_G.bottom" pcbStraightLine={true} thickness="0.3mm" />

      {/* DSG Gates */}
      <trace name="TR_Q5_G_DOG" from="Q5.pin1" to="VIA_Q5_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q6_G_DOG" from="Q6.pin1" to="VIA_Q6_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q7_G_DOG" from="Q7.pin1" to="VIA_Q7_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_Q8_G_DOG" from="Q8.pin1" to="VIA_Q8_G.top" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_DSG_G_B56" from="VIA_Q5_G.bottom" to="VIA_Q6_G.bottom" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_DSG_G_B67" from="VIA_Q6_G.bottom" to="VIA_Q7_G.bottom" pcbStraightLine={true} thickness="0.3mm" />
      <trace name="TR_DSG_G_B78" from="VIA_Q7_G.bottom" to="VIA_Q8_G.bottom" pcbStraightLine={true} thickness="0.3mm" />

      {/* Parallel MOSFET Sources & Drains: Optimized Layer Segregation */}
      {/* 1. CHG Source Bus on Bottom Layer with 16 Vias (4 Vias per MOSFET) */}
      <via name="VIA_Q1_S1" pcbX="24.50mm" pcbY="30.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q1.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q1_S2" pcbX="24.50mm" pcbY="28.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q1.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q1_S3" pcbX="25.70mm" pcbY="30.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q1.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q1_S4" pcbX="25.70mm" pcbY="28.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q1.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q2_S1" pcbX="24.50mm" pcbY="12.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q2.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q2_S2" pcbX="24.50mm" pcbY="10.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q2.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q2_S3" pcbX="25.70mm" pcbY="12.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q2.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q2_S4" pcbX="25.70mm" pcbY="10.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q2.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q3_S1" pcbX="24.50mm" pcbY="-5.53mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q3.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q3_S2" pcbX="24.50mm" pcbY="-7.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q3.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q3_S3" pcbX="25.70mm" pcbY="-5.53mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q3.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q3_S4" pcbX="25.70mm" pcbY="-7.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q3.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q4_S1" pcbX="24.50mm" pcbY="-23.52mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q4.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q4_S2" pcbX="24.50mm" pcbY="-25.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q4.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q4_S3" pcbX="25.70mm" pcbY="-23.52mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q4.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q4_S4" pcbX="25.70mm" pcbY="-25.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q4.pin3" fromLayer="top" toLayer="bottom" />
      {/* CHG Source Bus: 4-Via Matrix per FET & Bottom Inter-FET Bus */}
      {/* Q1 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q1_S_DOG1" from="Q1.pin3" to="VIA_Q1_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_DOG2" from="Q1.pin3" to="VIA_Q1_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_T13" from="VIA_Q1_S1.top" to="VIA_Q1_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_T24" from="VIA_Q1_S2.top" to="VIA_Q1_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_B12" from="VIA_Q1_S1.bottom" to="VIA_Q1_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_B34" from="VIA_Q1_S3.bottom" to="VIA_Q1_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_B13" from="VIA_Q1_S1.bottom" to="VIA_Q1_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q1_S_B24" from="VIA_Q1_S2.bottom" to="VIA_Q1_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q2 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q2_S_DOG1" from="Q2.pin3" to="VIA_Q2_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_DOG2" from="Q2.pin3" to="VIA_Q2_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_T13" from="VIA_Q2_S1.top" to="VIA_Q2_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_T24" from="VIA_Q2_S2.top" to="VIA_Q2_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_B12" from="VIA_Q2_S1.bottom" to="VIA_Q2_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_B34" from="VIA_Q2_S3.bottom" to="VIA_Q2_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_B13" from="VIA_Q2_S1.bottom" to="VIA_Q2_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q2_S_B24" from="VIA_Q2_S2.bottom" to="VIA_Q2_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q3 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q3_S_DOG1" from="Q3.pin3" to="VIA_Q3_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_DOG2" from="Q3.pin3" to="VIA_Q3_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_T13" from="VIA_Q3_S1.top" to="VIA_Q3_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_T24" from="VIA_Q3_S2.top" to="VIA_Q3_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_B12" from="VIA_Q3_S1.bottom" to="VIA_Q3_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_B34" from="VIA_Q3_S3.bottom" to="VIA_Q3_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_B13" from="VIA_Q3_S1.bottom" to="VIA_Q3_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q3_S_B24" from="VIA_Q3_S2.bottom" to="VIA_Q3_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q4 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q4_S_DOG1" from="Q4.pin3" to="VIA_Q4_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_DOG2" from="Q4.pin3" to="VIA_Q4_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_T13" from="VIA_Q4_S1.top" to="VIA_Q4_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_T24" from="VIA_Q4_S2.top" to="VIA_Q4_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_B12" from="VIA_Q4_S1.bottom" to="VIA_Q4_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_B34" from="VIA_Q4_S3.bottom" to="VIA_Q4_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_B13" from="VIA_Q4_S1.bottom" to="VIA_Q4_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q4_S_B24" from="VIA_Q4_S2.bottom" to="VIA_Q4_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      <trace name="TR_CHG_S_B12" from="VIA_Q1_S1.bottom" to="VIA_Q2_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />
      <trace name="TR_CHG_S_B23" from="VIA_Q2_S1.bottom" to="VIA_Q3_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />
      <trace name="TR_CHG_S_B34" from="VIA_Q3_S1.bottom" to="VIA_Q4_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />

      {/* 2. DSG Source Bus on Bottom Layer with 16 Vias (4 Vias per MOSFET) */}
      <via name="VIA_Q5_S1" pcbX="40.50mm" pcbY="30.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q5.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q5_S2" pcbX="40.50mm" pcbY="28.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q5.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q5_S3" pcbX="41.70mm" pcbY="30.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q5.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q5_S4" pcbX="41.70mm" pcbY="28.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q5.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q6_S1" pcbX="40.50mm" pcbY="12.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q6.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q6_S2" pcbX="40.50mm" pcbY="10.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q6.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q6_S3" pcbX="41.70mm" pcbY="12.48mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q6.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q6_S4" pcbX="41.70mm" pcbY="10.88mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q6.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q7_S1" pcbX="40.50mm" pcbY="-5.53mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q7.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q7_S2" pcbX="40.50mm" pcbY="-7.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q7.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q7_S3" pcbX="41.70mm" pcbY="-5.53mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q7.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q7_S4" pcbX="41.70mm" pcbY="-7.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q7.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q8_S1" pcbX="40.50mm" pcbY="-23.52mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q8.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q8_S2" pcbX="40.50mm" pcbY="-25.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q8.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q8_S3" pcbX="41.70mm" pcbY="-23.52mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q8.pin3" fromLayer="top" toLayer="bottom" />
      <via name="VIA_Q8_S4" pcbX="41.70mm" pcbY="-25.12mm" holeDiameter="0.4mm" outerDiameter="0.8mm" connectsTo="Q8.pin3" fromLayer="top" toLayer="bottom" />
      {/* DSG Source Bus: 4-Via Matrix per FET & Bottom Inter-FET Bus */}
      {/* Q5 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q5_S_DOG1" from="Q5.pin3" to="VIA_Q5_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_DOG2" from="Q5.pin3" to="VIA_Q5_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_T13" from="VIA_Q5_S1.top" to="VIA_Q5_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_T24" from="VIA_Q5_S2.top" to="VIA_Q5_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_B12" from="VIA_Q5_S1.bottom" to="VIA_Q5_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_B34" from="VIA_Q5_S3.bottom" to="VIA_Q5_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_B13" from="VIA_Q5_S1.bottom" to="VIA_Q5_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q5_S_B24" from="VIA_Q5_S2.bottom" to="VIA_Q5_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q6 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q6_S_DOG1" from="Q6.pin3" to="VIA_Q6_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_DOG2" from="Q6.pin3" to="VIA_Q6_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_T13" from="VIA_Q6_S1.top" to="VIA_Q6_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_T24" from="VIA_Q6_S2.top" to="VIA_Q6_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_B12" from="VIA_Q6_S1.bottom" to="VIA_Q6_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_B34" from="VIA_Q6_S3.bottom" to="VIA_Q6_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_B13" from="VIA_Q6_S1.bottom" to="VIA_Q6_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q6_S_B24" from="VIA_Q6_S2.bottom" to="VIA_Q6_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q7 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q7_S_DOG1" from="Q7.pin3" to="VIA_Q7_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_DOG2" from="Q7.pin3" to="VIA_Q7_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_T13" from="VIA_Q7_S1.top" to="VIA_Q7_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_T24" from="VIA_Q7_S2.top" to="VIA_Q7_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_B12" from="VIA_Q7_S1.bottom" to="VIA_Q7_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_B34" from="VIA_Q7_S3.bottom" to="VIA_Q7_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_B13" from="VIA_Q7_S1.bottom" to="VIA_Q7_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q7_S_B24" from="VIA_Q7_S2.bottom" to="VIA_Q7_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      {/* Q8 4-Via Source Bridge (Top & Bottom Copper Ties) */}
      <trace name="TR_Q8_S_DOG1" from="Q8.pin3" to="VIA_Q8_S1.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_DOG2" from="Q8.pin3" to="VIA_Q8_S2.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_T13" from="VIA_Q8_S1.top" to="VIA_Q8_S3.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_T24" from="VIA_Q8_S2.top" to="VIA_Q8_S4.top" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_B12" from="VIA_Q8_S1.bottom" to="VIA_Q8_S2.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_B34" from="VIA_Q8_S3.bottom" to="VIA_Q8_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_B13" from="VIA_Q8_S1.bottom" to="VIA_Q8_S3.bottom" pcbStraightLine={true} thickness="1.2mm" />
      <trace name="TR_Q8_S_B24" from="VIA_Q8_S2.bottom" to="VIA_Q8_S4.bottom" pcbStraightLine={true} thickness="1.2mm" />

      <trace name="TR_DSG_S_B56" from="VIA_Q5_S1.bottom" to="VIA_Q6_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />
      <trace name="TR_DSG_S_B67" from="VIA_Q6_S1.bottom" to="VIA_Q7_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />
      <trace name="TR_DSG_S_B78" from="VIA_Q7_S1.bottom" to="VIA_Q8_S1.bottom" pcbStraightLine={true} thickness="2.0mm" />
      <trace name="TR_DSG_S_SHUNT" from="VIA_Q8_S1.bottom" to="R_SHUNT.pin1" pcbStraightLine={true} thickness="2.0mm" />

      {/* ========================================================================= */}
      {/* High-Current Common Drain Bus (Deterministic 3mm Traces, No Copper Pour)  */}
      {/* ========================================================================= */}

      {/* 1. CHG Drain Trunk (Top to Bottom along X=18mm) */}
      <trace name="TR_DRAIN_Q1_Q2" from="Q1.pin2" to="Q2.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />
      <trace name="TR_DRAIN_Q2_Q3" from="Q2.pin2" to="Q3.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />
      <trace name="TR_DRAIN_Q3_Q4" from="Q3.pin2" to="Q4.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />

      {/* 2. Horizontal Bridge tying CHG and DSG columns across the bottom */}
      <trace name="TR_DRAIN_Q4_Q8" from="Q4.pin2" to="Q8.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />

      {/* 3. DSG Drain Trunk (Bottom to Top along X=34mm) */}
      <trace name="TR_DRAIN_Q8_Q7" from="Q8.pin2" to="Q7.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />
      <trace name="TR_DRAIN_Q7_Q6" from="Q7.pin2" to="Q6.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />
      <trace name="TR_DRAIN_Q6_Q5" from="Q6.pin2" to="Q5.pin2" thickness="3.0mm" pcbStraightLine={true} layer="top" />

      {/* Pull-down Resistors between Gate and Source */}
      <trace name="TR_PD_CHG_GATE" from="R_PD_CHG.pin1" to="VIA_Q1_G.bottom" thickness="0.3mm" />
      <trace name="TR_PD_CHG_SOURCE" from="R_PD_CHG.pin2" to="VIA_Q1_S1.bottom" thickness="0.3mm" />
      <trace name="TR_PD_DSG_GATE" from="R_PD_DSG.pin1" to="VIA_Q5_G.bottom" thickness="0.3mm" />
      <trace name="TR_PD_DSG_SOURCE" from="R_PD_DSG.pin2" to="VIA_Q5_S1.bottom" thickness="0.3mm" />

      {/* Shunt & Power Path */}
      <trace name="TR_SHUNT_SRP" from="R_SHUNT.pin1" to="R_FILTER_SRP.pin1" pcbStraightLine={true} />
      <trace name="TR_SHUNT_SRN" from="R_SHUNT.pin2" to="R_FILTER_SRN.pin1" pcbStraightLine={true} />
      <trace name="TR_FILTER_SRP_OUT" from="R_FILTER_SRP.pin2" to="C_FILTER_SRP.pin1" pcbStraightLine={true} />
      <trace name="TR_FILTER_SRN_OUT" from="R_FILTER_SRN.pin2" to="C_FILTER_SRN.pin1" pcbStraightLine={true} />
      <trace name="TR_C_FILTER_SRP_GND" path={["C_FILTER_SRP.pin2", "R_SHUNT.pin2"]} />
      <trace name="TR_C_FILTER_SRN_GND" path={["C_FILTER_SRN.pin2", "R_SHUNT.pin2"]} />

      {/* Decoupling Capacitor Connections */}
      <trace name="TR_DRV_VCC_LINK" from="U_CHG.pin8" to="U_DSG.pin8" />
      <trace name="TR_DRV_GND_LINK" from="U_CHG.pin5" to="U_DSG.pin5" />
      <trace name="TR_DRV_GND_LV_LINK" from="U_CHG.pin3" to="U_DSG.pin3" />
      <trace name="TR_BULK_CHG_VDD" from="C_BULK_CHG.pin1" to="U_CHG.pin8" />
      <trace name="TR_BULK_CHG_GND" from="C_BULK_CHG.pin2" to="U_CHG.pin5" />
      <trace name="TR_BYP_CHG_VDD" from="C_BYP_CHG.pin1" to="U_CHG.pin8" />
      <trace name="TR_BYP_CHG_GND" from="C_BYP_CHG.pin2" to="U_CHG.pin5" />

      <trace name="TR_BULK_DSG_VDD" from="C_BULK_DSG.pin1" to="U_DSG.pin8" />
      <trace name="TR_BULK_DSG_GND" from="C_BULK_DSG.pin2" to="U_DSG.pin5" />
      <trace name="TR_BYP_DSG_VDD" from="C_BYP_DSG.pin1" to="U_DSG.pin8" />
      <trace name="TR_BYP_DSG_GND" from="C_BYP_DSG.pin2" to="U_DSG.pin5" />

    </subcircuit>
  );
};

export default SwitchingCircuit;
