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
      <resistor name="R_SHUNT" pcbX="34.00mm" pcbY="-32.00mm" pcbRotation={0.0} resistance="1mohm" footprint="2512" schX="2" schY="-10" />
      
      {/* Current Sense Filter */}
      <resistor name="R_FILTER_SRP" pcbX="31.00mm" pcbY="-27.00mm" pcbRotation={0.0} layer="bottom" resistance="100ohm" footprint="0603" schX="0" schY="-10" schRotation="270" />
      <resistor name="R_FILTER_SRN" pcbX="37.00mm" pcbY="-27.00mm" pcbRotation={0.0} layer="bottom" resistance="100ohm" footprint="0603" schX="5" schY="-10" schRotation="270" />
      <capacitor name="C_FILTER_SRP" pcbX="31.00mm" pcbY="-25.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" footprint="0603" schX="0" schY="-11" schRotation="270" />
      <capacitor name="C_FILTER_SRN" pcbX="37.00mm" pcbY="-25.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" footprint="0603" schX="5" schY="-11" schRotation="270" />

      {/* Connections */}
      {/* Gate Drive Traces */}
      <trace name="TR_CHG_DRV_GATE" from="U_CHG.pin6" to="R_GATE_CHG.pin1" />
      <trace name="TR_CHG_GATE_RES" from="R_GATE_CHG.pin2" to="Q1.pin1" />
      <trace name="TR_DSG_DRV_GATE" from="U_DSG.pin6" to="R_GATE_DSG.pin1" />
      <trace name="TR_DSG_GATE_RES" from="R_GATE_DSG.pin2" to="Q5.pin1" />

      {/* Parallel MOSFET Gates */}
      <trace name="TR_Q_CHG_GATES" from="Q1.pin1" to="Q2.pin1" />
      <trace name="TR_Q_CHG_GATES_2" from="Q2.pin1" to="Q3.pin1" />
      <trace name="TR_Q_CHG_GATES_3" from="Q3.pin1" to="Q4.pin1" />

      <trace name="TR_Q_DSG_GATES" from="Q5.pin1" to="Q6.pin1" />
      <trace name="TR_Q_DSG_GATES_2" from="Q6.pin1" to="Q7.pin1" />
      <trace name="TR_Q_DSG_GATES_3" from="Q7.pin1" to="Q8.pin1" />

      {/* Parallel MOSFET Sources */}
      {/* CHG sources connected together and to PACK_NEG */}
      <trace name="TR_Q_CHG_SOURCES" from="Q1.pin3" to="Q2.pin3" thickness="2.0mm" />
      <trace name="TR_Q_CHG_SOURCES_2" from="Q2.pin3" to="Q3.pin3" thickness="2.0mm" />
      <trace name="TR_Q_CHG_SOURCES_3" from="Q3.pin3" to="Q4.pin3" thickness="2.0mm" />

      {/* DSG sources connected together and to R_SHUNT.pin1 */}
      <trace name="TR_Q_DSG_SOURCES" from="Q5.pin3" to="Q6.pin3" thickness="2.0mm" />
      <trace name="TR_Q_DSG_SOURCES_2" from="Q6.pin3" to="Q7.pin3" thickness="2.0mm" />
      <trace name="TR_Q_DSG_SOURCES_3" from="Q7.pin3" to="Q8.pin3" thickness="2.0mm" />
      <trace name="TR_DSG_SOURCES_TO_SHUNT" from="Q8.pin3" to="R_SHUNT.pin1" thickness="2.5mm" />

      {/* Back-to-Back Drains Shorted Together (Common Drain Configuration) */}
      <trace name="TR_Q_CHG_DRAINS" from="Q1.pin2" to="Q2.pin2" thickness="2.0mm" />
      <trace name="TR_Q_CHG_DRAINS_2" from="Q2.pin2" to="Q3.pin2" thickness="2.0mm" />
      <trace name="TR_Q_CHG_DRAINS_3" from="Q3.pin2" to="Q4.pin2" thickness="2.0mm" />

      <trace name="TR_Q_DSG_DRAINS" from="Q5.pin2" to="Q6.pin2" thickness="2.0mm" />
      <trace name="TR_Q_DSG_DRAINS_2" from="Q6.pin2" to="Q7.pin2" thickness="2.0mm" />
      <trace name="TR_Q_DSG_DRAINS_3" from="Q7.pin2" to="Q8.pin2" thickness="2.0mm" />

      <trace name="TR_CHG_DSG_COMMON_DRAINS" from="Q1.pin2" to="Q5.pin2" thickness="2.5mm" />

      {/* Pull-down Resistors between Gate and Source */}
      <trace name="TR_PD_CHG_GATE" from="R_PD_CHG.pin1" to="Q1.pin1" />
      <trace name="TR_PD_CHG_SOURCE" from="R_PD_CHG.pin2" to="Q1.pin3" />

      <trace name="TR_PD_DSG_GATE" from="R_PD_DSG.pin1" to="Q5.pin1" />
      <trace name="TR_PD_DSG_SOURCE" from="R_PD_DSG.pin2" to="Q5.pin3" />

      {/* Shunt & Power Path */}
      <trace name="TR_SHUNT_OUT" from="R_SHUNT.pin2" to="R_SHUNT.pin2" />
      <trace name="TR_SHUNT_SRP" from="R_SHUNT.pin1" to="R_FILTER_SRP.pin1" />
      <trace name="TR_SHUNT_SRN" from="R_SHUNT.pin2" to="R_FILTER_SRN.pin1" />
      <trace name="TR_FILTER_SRP_OUT" from="R_FILTER_SRP.pin2" to="C_FILTER_SRP.pin1" />
      <trace name="TR_FILTER_SRN_OUT" from="R_FILTER_SRN.pin2" to="C_FILTER_SRN.pin1" />
      <trace name="TR_C_FILTER_SRP_GND" from="C_FILTER_SRP.pin2" to="U_CHG.pin5" />
      <trace name="TR_C_FILTER_SRN_GND" from="C_FILTER_SRN.pin2" to="U_CHG.pin5" />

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
