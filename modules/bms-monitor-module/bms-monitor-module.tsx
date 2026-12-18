import React from "react";
import { BQ79616PAPRQ1 } from "./imports/BQ79616PAPRQ1";
import { BSMD0603_010_33V } from "./imports/BSMD0603_010_33V";
import { MJD44H11T4G } from "./imports/MJD44H11T4G";

// PCB Placement Coordinates generated deterministically by VHL Component Placement Pipeline
const BMM_PLACEMENTS: Record<string, { pcbX: string; pcbY: string; pcbRotation: number; layer: "top" | "bottom" }> = {
  "C_AVDD": { pcbX: "-5.91mm", pcbY: "15.06mm", pcbRotation: 180.0, layer: "bottom" },
  "C_BAT": { pcbX: "-9.96mm", pcbY: "-6.40mm", pcbRotation: 0.0, layer: "bottom" },
  "C_BBP": { pcbX: "-10.20mm", pcbY: "-12.28mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMHN": { pcbX: "-13.96mm", pcbY: "-6.89mm", pcbRotation: 180.0, layer: "bottom" },
  "C_COMHP": { pcbX: "-9.12mm", pcbY: "16.16mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMLN": { pcbX: "0.74mm", pcbY: "19.32mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMLP": { pcbX: "13.31mm", pcbY: "13.99mm", pcbRotation: 90.0, layer: "bottom" },
  "C_CVDD": { pcbX: "-10.75mm", pcbY: "12.95mm", pcbRotation: 0.0, layer: "bottom" },
  "C_DVDD": { pcbX: "-13.18mm", pcbY: "9.43mm", pcbRotation: 90.0, layer: "bottom" },
  "C_LDOIN": { pcbX: "-10.74mm", pcbY: "10.49mm", pcbRotation: 0.0, layer: "bottom" },
  "C_NEG5V": { pcbX: "-5.91mm", pcbY: "17.44mm", pcbRotation: 0.0, layer: "bottom" },
  "C_REF": { pcbX: "5.87mm", pcbY: "17.53mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC1": { pcbX: "-6.48mm", pcbY: "-3.62mm", pcbRotation: 90.0, layer: "bottom" },
  "C_VC10": { pcbX: "19.30mm", pcbY: "-2.13mm", pcbRotation: 90.0, layer: "bottom" },
  "C_VC11": { pcbX: "11.93mm", pcbY: "9.88mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC12": { pcbX: "16.47mm", pcbY: "1.39mm", pcbRotation: 270.0, layer: "bottom" },
  "C_VC13": { pcbX: "11.93mm", pcbY: "11.55mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC14": { pcbX: "-6.58mm", pcbY: "6.40mm", pcbRotation: 270.0, layer: "bottom" },
  "C_VC15": { pcbX: "10.28mm", pcbY: "15.14mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC16": { pcbX: "-10.98mm", pcbY: "0.10mm", pcbRotation: 270.0, layer: "bottom" },
  "C_VC2": { pcbX: "-3.52mm", pcbY: "-14.47mm", pcbRotation: 180.0, layer: "bottom" },
  "C_VC3": { pcbX: "-2.79mm", pcbY: "-16.16mm", pcbRotation: 180.0, layer: "bottom" },
  "C_VC4": { pcbX: "9.09mm", pcbY: "-10.74mm", pcbRotation: 270.0, layer: "bottom" },
  "C_VC5": { pcbX: "12.48mm", pcbY: "-6.05mm", pcbRotation: 90.0, layer: "bottom" },
  "C_VC6": { pcbX: "-2.35mm", pcbY: "-17.86mm", pcbRotation: 180.0, layer: "bottom" },
  "C_VC7": { pcbX: "15.89mm", pcbY: "-4.36mm", pcbRotation: 90.0, layer: "bottom" },
  "C_VC8": { pcbX: "11.93mm", pcbY: "4.47mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC9": { pcbX: "13.06mm", pcbY: "-1.12mm", pcbRotation: 270.0, layer: "bottom" },
  "F0": { pcbX: "10.00mm", pcbY: "17.50mm", pcbRotation: 180.0, layer: "bottom" },
  "F1": { pcbX: "-6.70mm", pcbY: "-12.55mm", pcbRotation: -0.0, layer: "bottom" },
  "F10": { pcbX: "18.55mm", pcbY: "-9.46mm", pcbRotation: -0.0, layer: "bottom" },
  "F11": { pcbX: "-1.54mm", pcbY: "8.73mm", pcbRotation: 270.0, layer: "bottom" },
  "F12": { pcbX: "17.22mm", pcbY: "8.72mm", pcbRotation: 180.0, layer: "bottom" },
  "F13": { pcbX: "4.03mm", pcbY: "14.86mm", pcbRotation: 270.0, layer: "bottom" },
  "F14": { pcbX: "-4.00mm", pcbY: "13.24mm", pcbRotation: 180.0, layer: "bottom" },
  "F15": { pcbX: "2.02mm", pcbY: "15.89mm", pcbRotation: 270.0, layer: "bottom" },
  "F16": { pcbX: "-9.28mm", pcbY: "8.59mm", pcbRotation: 180.0, layer: "bottom" },
  "F2": { pcbX: "2.42mm", pcbY: "-12.89mm", pcbRotation: 90.0, layer: "bottom" },
  "F3": { pcbX: "4.41mm", pcbY: "-16.66mm", pcbRotation: 90.0, layer: "bottom" },
  "F4": { pcbX: "9.85mm", pcbY: "-3.42mm", pcbRotation: 180.0, layer: "bottom" },
  "F5": { pcbX: "11.79mm", pcbY: "-13.37mm", pcbRotation: -0.0, layer: "bottom" },
  "F6": { pcbX: "4.98mm", pcbY: "-20.19mm", pcbRotation: 90.0, layer: "bottom" },
  "F7": { pcbX: "15.31mm", pcbY: "-11.69mm", pcbRotation: -0.0, layer: "bottom" },
  "F8": { pcbX: "3.33mm", pcbY: "1.01mm", pcbRotation: 270.0, layer: "bottom" },
  "F9": { pcbX: "13.81mm", pcbY: "6.29mm", pcbRotation: 180.0, layer: "bottom" },
  "Q1": { pcbX: "-35.00mm", pcbY: "0.00mm", pcbRotation: -90.0, layer: "top" },
  "R_CB1": { pcbX: "-7.86mm", pcbY: "-15.23mm", pcbRotation: -90.0, layer: "bottom" },
  "R_CB10": { pcbX: "17.92mm", pcbY: "-12.82mm", pcbRotation: -90.0, layer: "bottom" },
  "R_CB11": { pcbX: "-2.08mm", pcbY: "11.41mm", pcbRotation: 180.0, layer: "bottom" },
  "R_CB12": { pcbX: "17.98mm", pcbY: "12.08mm", pcbRotation: 90.0, layer: "bottom" },
  "R_CB13": { pcbX: "-0.58mm", pcbY: "14.00mm", pcbRotation: 180.0, layer: "bottom" },
  "R_CB14": { pcbX: "-3.09mm", pcbY: "16.21mm", pcbRotation: 90.0, layer: "bottom" },
  "R_CB15": { pcbX: "-0.63mm", pcbY: "16.65mm", pcbRotation: 180.0, layer: "bottom" },
  "R_CB16": { pcbX: "-8.32mm", pcbY: "11.73mm", pcbRotation: 90.0, layer: "bottom" },
  "R_CB2": { pcbX: "8.36mm", pcbY: "-13.44mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB3": { pcbX: "7.90mm", pcbY: "-16.90mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB4": { pcbX: "10.60mm", pcbY: "-0.05mm", pcbRotation: 90.0, layer: "bottom" },
  "R_CB5": { pcbX: "10.97mm", pcbY: "-16.74mm", pcbRotation: -90.0, layer: "bottom" },
  "R_CB6": { pcbX: "8.34mm", pcbY: "-21.06mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB7": { pcbX: "14.38mm", pcbY: "-15.05mm", pcbRotation: -90.0, layer: "bottom" },
  "R_CB8": { pcbX: "-2.08mm", pcbY: "6.13mm", pcbRotation: 180.0, layer: "bottom" },
  "R_CB9": { pcbX: "14.56mm", pcbY: "9.85mm", pcbRotation: 90.0, layer: "bottom" },
  "R_FAULT_PU": { pcbX: "-13.39mm", pcbY: "-9.64mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO1": { pcbX: "-6.03mm", pcbY: "-15.52mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO2": { pcbX: "-15.67mm", pcbY: "-10.10mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO3": { pcbX: "-11.70mm", pcbY: "-15.50mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO4": { pcbX: "-17.92mm", pcbY: "-6.89mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO5": { pcbX: "-14.14mm", pcbY: "-13.78mm", pcbRotation: 180.0, layer: "bottom" },
  "R_PU_GPIO6": { pcbX: "-19.30mm", pcbY: "-3.68mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO7": { pcbX: "-19.30mm", pcbY: "1.76mm", pcbRotation: -90.0, layer: "bottom" },
  "R_PU_GPIO8": { pcbX: "-15.63mm", pcbY: "9.97mm", pcbRotation: -90.0, layer: "bottom" },
  "R_VC1": { pcbX: "-6.69mm", pcbY: "-6.78mm", pcbRotation: 90.0, layer: "bottom" },
  "R_VC10": { pcbX: "19.30mm", pcbY: "-6.09mm", pcbRotation: 90.0, layer: "bottom" },
  "R_VC11": { pcbX: "11.93mm", pcbY: "8.21mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC12": { pcbX: "16.47mm", pcbY: "5.35mm", pcbRotation: 270.0, layer: "bottom" },
  "R_VC13": { pcbX: "6.69mm", pcbY: "13.93mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC14": { pcbX: "-6.56mm", pcbY: "9.87mm", pcbRotation: 270.0, layer: "bottom" },
  "R_VC15": { pcbX: "6.71mm", pcbY: "15.69mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC16": { pcbX: "-9.45mm", pcbY: "5.92mm", pcbRotation: 270.0, layer: "bottom" },
  "R_VC2": { pcbX: "-0.20mm", pcbY: "-11.46mm", pcbRotation: 180.0, layer: "bottom" },
  "R_VC3": { pcbX: "1.17mm", pcbY: "-15.49mm", pcbRotation: 180.0, layer: "bottom" },
  "R_VC4": { pcbX: "9.09mm", pcbY: "-6.78mm", pcbRotation: 270.0, layer: "bottom" },
  "R_VC5": { pcbX: "12.48mm", pcbY: "-10.01mm", pcbRotation: 90.0, layer: "bottom" },
  "R_VC6": { pcbX: "1.61mm", pcbY: "-17.72mm", pcbRotation: 180.0, layer: "bottom" },
  "R_VC7": { pcbX: "15.89mm", pcbY: "-8.32mm", pcbRotation: 90.0, layer: "bottom" },
  "R_VC8": { pcbX: "6.40mm", pcbY: "2.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC9": { pcbX: "13.06mm", pcbY: "2.05mm", pcbRotation: 270.0, layer: "bottom" },
  "U1": { pcbX: "-18.00mm", pcbY: "0.00mm", pcbRotation: 0.0, layer: "top" },
};

interface BmsMonitorModuleProps {
  showAsSchematicBox?: boolean;
  name?: string;
  schX?: number;
  schY?: number;
}

/**
 * BmsMonitorModule - High-voltage BMS Monitor Module
 * Based on BQ79616, supports 16 series cells, passive balancing,
 * and 8-channel temperature sensing. All hardware connectors are externalized as ports.
 */
export const BmsMonitorModule = ({ name, schX, schY, showAsSchematicBox }: BmsMonitorModuleProps) => {
  return (
    <subcircuit exposeNets name={name} pcbX="0mm" pcbY="0mm" schX={schX} schY={schY} showAsSchematicBox={showAsSchematicBox}>
        
        {/* ==========================================
           EXTERNAL INTERFACE PORTS
           ========================================== */}
        
        {/* Interface: Battery Stack Power */}
        <port name="BAT" direction="left" />

        {/* Interface: Cell Taps (17 Taps: 0-16) */}
        {Array.from({ length: 17 }).map((_, i) => (
          <port key={`port_cell_tap_${i}`} name={`CELL_TAP_${i}`} direction="left" />
        ))}

        {/* Interface: Daisy Chain Communications */}
        <port name="COM_HP" direction="right" />
        <port name="COM_HN" direction="right" />
        <port name="COM_LP" direction="right" />
        <port name="COM_LN" direction="right" />

        {/* Interface: Ancillary Signals / Power Rail Breakouts */}
        <port name="CVDD" direction="right" connectsTo={["U1.pin45"]} />
        <port name="NFAULT" direction="right" connectsTo={["U1.pin62"]} />
        <port name="PAD" direction="right" connectsTo={["U1.pin65"]} />
        <port name="GND_ANCILLARY" direction="right" />

        {/* Interface: Thermistor Channels (8 Analog Inputs + VREF + GND) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <port key={`port_ntc_${i + 1}`} name={`NTC_CH${i + 1}`} direction="right" />
        ))}
        <port name="VREF_NTC" direction="right" connectsTo={["U1.pin51"]} />
        <port name="GND_NTC" direction="right" />

        {/* Main ASIC: BQ79616 16-Series Battery Monitor */}
        <BQ79616PAPRQ1 name="U1" pcbX="-18.00mm" pcbY="0.00mm" pcbRotation={0.0} schX={0} schY={0} />

        {/* Pre-regulator NPN Transistor for LDOIN supply */}
        <MJD44H11T4G name="Q1" pcbX="-35.00mm" pcbY="0.00mm" pcbRotation={-90.0} schX={0} schY={-5} />

        {/* ==========================================
           CELL SENSING & BALANCING INTERFACE
           ========================================== */}
        {Array.from({ length: 17 }).map((_, i) => {
          const tapIndex = i; // CELL_TAP_0 to CELL_TAP_16
          const yPos = 12 - i * 1.5;
          const p_cb = BMM_PLACEMENTS[`R_CB${tapIndex}`];
          const p_f = BMM_PLACEMENTS[`F${tapIndex}`];
          const p_vc = BMM_PLACEMENTS[`R_VC${tapIndex}`];
          const p_cvc = BMM_PLACEMENTS[`C_VC${tapIndex}`];
          
          return (
            <React.Fragment key={`cell_tap_${tapIndex}`}>
               {tapIndex > 0 ? (
                 <React.Fragment>
                   {/* Balancing components */}
                   <resistor name={`R_CB${tapIndex}`} pcbX={p_cb?.pcbX} pcbY={p_cb?.pcbY} pcbRotation={p_cb?.pcbRotation} layer={p_cb?.layer} resistance="22ohm" footprint="0603" schX={-11} schY={yPos + 0.3} />
                   <trace name={`t_cbp_${tapIndex}`} from={`.CELL_TAP_${tapIndex}`} to={`R_CB${tapIndex}.1`} />
                   <trace name={`t_cbu_${tapIndex}`} from={`R_CB${tapIndex}.2`} to={`U1.pin${4 + (tapIndex - 1) * 2}`} />

                   {/* Sensing components */}
                   <BSMD0603_010_33V name={`F${tapIndex}`} pcbX={p_f?.pcbX} pcbY={p_f?.pcbY} pcbRotation={p_f?.pcbRotation} layer={p_f?.layer} schX={-12.5} schY={yPos} />
                   <trace name={`t_fin_${tapIndex}`} from={`.CELL_TAP_${tapIndex}`} to={`F${tapIndex}.pin1`} />
                   
                   <resistor name={`R_VC${tapIndex}`} pcbX={p_vc?.pcbX} pcbY={p_vc?.pcbY} pcbRotation={p_vc?.pcbRotation} layer={p_vc?.layer} resistance="1kohm" footprint="0603" schX={-9.5} schY={yPos - 0.3} />
                   <trace name={`t_fout_${tapIndex}`} from={`F${tapIndex}.pin2`} to={`R_VC${tapIndex}.1`} />
                   <trace name={`t_vcu_${tapIndex}`} from={`R_VC${tapIndex}.2`} to={`U1.pin${5 + (tapIndex - 1) * 2}`} />
                   
                   <capacitor name={`C_VC${tapIndex}`} pcbX={p_cvc?.pcbX} pcbY={p_cvc?.pcbY} pcbRotation={p_cvc?.pcbRotation} layer={p_cvc?.layer} capacitance="100nF" footprint="0603" schX={-7} schY={yPos - 0.6} />
                   <trace name={`t_cvcu1_${tapIndex}`} from={`U1.pin${5 + (tapIndex - 1) * 2}`} to={`C_VC${tapIndex}.1`} />
                   <trace name={`t_cvcu2_${tapIndex}`} from={`U1.pin${tapIndex === 1 ? 39 : 5 + (tapIndex - 2) * 2}`} to={`C_VC${tapIndex}.2`} />
                 </React.Fragment>
               ) : (
                 /* Ground Tap */
                 <React.Fragment>
                   <BSMD0603_010_33V name={`F0`} pcbX={p_f?.pcbX} pcbY={p_f?.pcbY} pcbRotation={p_f?.pcbRotation} layer={p_f?.layer} schX={-12.5} schY={yPos} />
                   <trace name={`t_fin_0`} from={`.CELL_TAP_0`} to={`F0.pin1`} />
                   <trace name={`t_f0out`} from={`F0.pin2`} to={`U1.pin39`} />
                 </React.Fragment>
               )}
            </React.Fragment>
          );
        })}

        {/* Power Supply Components */}
        <capacitor name="C_BAT" pcbX="-9.96mm" pcbY="-6.40mm" pcbRotation={0.0} layer="bottom" capacitance="10uF" footprint="0603" schX={-3} schY={6} />
        <trace name="t_bat_u1_1" from=".BAT" to="U1.pin1" />
        <trace name="t_u1_1_cbat1" from="U1.pin1" to="C_BAT.1" />
        <trace name="t_u1_39_cbat2" from="U1.pin39" to="C_BAT.2" />

        <capacitor name="C_LDOIN" pcbX="-10.74mm" pcbY="10.49mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0603" schX={-4.5} schY={4.5} />
        <trace name="t_u1_1_q1c" from="U1.pin1" to="Q1.C" />
        <trace name="t_u1_48_q1b" from="U1.pin48" to="Q1.B" />
        <trace name="t_q1e_u1_47" from="Q1.E" to="U1.pin47" />
        <trace name="t_u1_47_cldoin1" from="U1.pin47" to="C_LDOIN.1" />
        <trace name="t_u1_39_cldoin2" from="U1.pin39" to="C_LDOIN.2" />

        {/* Internal LDO Decoupling - Grouped near U1 */}
        <capacitor name="C_AVDD" pcbX="-5.91mm" pcbY="15.06mm" pcbRotation={180.0} layer="bottom" capacitance="1uF" footprint="0603" schX={3} schY={4.5} />
        <trace name="t_u1_38_cavdd1" from="U1.pin38" to="C_AVDD.1" />
        <trace name="t_u1_39_cavdd2" from="U1.pin39" to="C_AVDD.2" />

        <capacitor name="C_DVDD" pcbX="-13.18mm" pcbY="9.43mm" pcbRotation={90.0} layer="bottom" capacitance="1uF" footprint="0603" schX={3.75} schY={5.25} />
        <trace name="t_u1_49_cdvdd1" from="U1.pin49" to="C_DVDD.1" />
        <trace name="t_u1_39_cdvdd2" from="U1.pin39" to="C_DVDD.2" />

        <capacitor name="C_CVDD" pcbX="-10.75mm" pcbY="12.95mm" pcbRotation={0.0} layer="bottom" capacitance="1uF" footprint="0603" schX={4.5} schY={6} />
        <trace name="t_u1_45_ccvdd1" from="U1.pin45" to="C_CVDD.1" />
        <trace name="t_u1_39_ccvdd2" from="U1.pin39" to="C_CVDD.2" />

        <capacitor name="C_REF" pcbX="5.87mm" pcbY="17.53mm" pcbRotation={0.0} layer="bottom" capacitance="1uF" footprint="0603" schX={5.25} schY={6.75} />
        <trace name="t_u1_37_cref1" from="U1.pin37" to="C_REF.1" />
        <trace name="t_u1_36_cref2" from="U1.pin36" to="C_REF.2" />
        <trace name="t_u1_36_u1_39" from="U1.pin36" to="U1.pin39" />

        <capacitor name="C_BBP" pcbX="-10.20mm" pcbY="-12.28mm" pcbRotation={90.0} layer="bottom" capacitance="1uF" footprint="0603" schX={6} schY={7.5} />
        <trace name="t_u1_64_cbbp1" from="U1.pin64" to="C_BBP.1" />
        <trace name="t_u1_63_cbbp2" from="U1.pin63" to="C_BBP.2" />

        <capacitor name="C_NEG5V" pcbX="-5.91mm" pcbY="17.44mm" pcbRotation={0.0} layer="bottom" capacitance="1uF" footprint="0603" schX={6.75} schY={8.25} />
        <trace name="t_u1_44_cneg5v1" from="U1.pin44" to="C_NEG5V.1" />
        <trace name="t_u1_39_cneg5v2" from="U1.pin39" to="C_NEG5V.2" />

        {/* Daisy Chain Capacitors to Ports */}
        <capacitor name="C_COMHP" pcbX="-9.12mm" pcbY="16.16mm" pcbRotation={90.0} layer="bottom" capacitance="100nF" footprint="0603" schX={-6} schY={16} />
        <trace name="t_u1_43_ccomhp1" from="U1.pin43" to="C_COMHP.1" />
        <trace name="t_ccomhp2_p2_1" from="C_COMHP.2" to=".COM_HP" />

        <capacitor name="C_COMHN" pcbX="-13.96mm" pcbY="-6.89mm" pcbRotation={180.0} layer="bottom" capacitance="100nF" footprint="0603" schX={-2} schY={16} />
        <trace name="t_u1_42_ccomhn1" from="U1.pin42" to="C_COMHN.1" />
        <trace name="t_ccomhn2_p2_2" from="C_COMHN.2" to=".COM_HN" />

        <capacitor name="C_COMLP" pcbX="13.31mm" pcbY="13.99mm" pcbRotation={90.0} layer="bottom" capacitance="100nF" footprint="0603" schX={-2} schY={14.5} />
        <trace name="t_u1_40_ccomlp1" from="U1.pin40" to="C_COMLP.1" />
        <trace name="t_ccomlp2_p2_3" from="C_COMLP.2" to=".COM_LP" />

        <capacitor name="C_COMLN" pcbX="0.74mm" pcbY="19.32mm" pcbRotation={90.0} layer="bottom" capacitance="100nF" footprint="0603" schX={-6} schY={14.5} />
        <trace name="t_u1_41_ccomln1" from="U1.pin41" to="C_COMLN.1" />
        <trace name="t_ccomln2_p2_4" from="C_COMLN.2" to=".COM_LN" />

        {/* Ground Infrastructure & Returns */}
        <trace name="t_u1_39_u1_50" from="U1.pin39" to="U1.pin50" />
        <trace name="t_u1_50_u1_46" from="U1.pin50" to="U1.pin46" />
        <trace name="t_u1_46_u1_65" from="U1.pin46" to="U1.pin65" />
        <trace name="t_u1_65_p4_10" from="U1.pin65" to=".GND_NTC" />
        <trace name="t_p4_10_p3_3" from=".GND_NTC" to=".GND_ANCILLARY" />

        {/* Ancillary Passive Pull-ups & Routing */}
        <resistor name="R_FAULT_PU" pcbX="-13.39mm" pcbY="-9.64mm" pcbRotation={-90.0} layer="bottom" resistance="10kohm" footprint="0603" schX={7.5} schY={10.5} />
        <trace name="t_u1_45_rfpu1" from="U1.pin45" to="R_FAULT_PU.1" />
        <trace name="t_u1_62_rfpu2" from="U1.pin62" to="R_FAULT_PU.2" />

        {/* Thermistor Network Routing */}
        {Array.from({ length: 8 }).map((_, i) => {
          const gpioIndex = i + 1;
          const yPos = 5.25 - i * 1.5;
          const u1Pin = 62 - gpioIndex; 
          const p_pu = BMM_PLACEMENTS[`R_PU_GPIO${gpioIndex}`];
          return (
            <React.Fragment key={`ntc_pullup_${gpioIndex}`}>
              <trace name={`t_u1_${u1Pin}_p4_${gpioIndex}`} from={`U1.pin${u1Pin}`} to={`.NTC_CH${gpioIndex}`} />
              <resistor name={`R_PU_GPIO${gpioIndex}`} pcbX={p_pu?.pcbX} pcbY={p_pu?.pcbY} pcbRotation={p_pu?.pcbRotation} layer={p_pu?.layer} resistance="10kohm" footprint="0603" schX={10.5} schY={yPos} />
              <trace name={`t_u1_51_rpu1_${gpioIndex}`} from="U1.pin51" to={`R_PU_GPIO${gpioIndex}.1`} />
              <trace name={`t_u1_${u1Pin}_rpu2_${gpioIndex}`} from={`U1.pin${u1Pin}`} to={`R_PU_GPIO${gpioIndex}.2`} />
            </React.Fragment>
          );
        })}
    </subcircuit>
  );
};