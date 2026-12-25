import React from "react";
import { BQ79616PAPRQ1 } from "./imports/BQ79616PAPRQ1";
import { BSMD0603_010_33V } from "./imports/BSMD0603_010_33V";
import { MJD44H11T4G } from "./imports/MJD44H11T4G";

// PCB Placement Coordinates generated deterministically by VHL Component Placement Pipeline
const BMM_PLACEMENTS: Record<string, { pcbX: string; pcbY: string; pcbRotation: number; layer: "top" | "bottom" }> = {
  "R_PU_GPIO1": { pcbX: "-27.50mm", pcbY: "-7.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO2": { pcbX: "-27.50mm", pcbY: "-5.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO3": { pcbX: "-27.50mm", pcbY: "-3.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO4": { pcbX: "-27.50mm", pcbY: "-1.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO5": { pcbX: "-27.50mm", pcbY: "1.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO6": { pcbX: "-27.50mm", pcbY: "3.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO7": { pcbX: "-27.50mm", pcbY: "5.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_PU_GPIO8": { pcbX: "-27.50mm", pcbY: "7.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_DVDD": { pcbX: "-31.50mm", pcbY: "3.50mm", pcbRotation: 0.0, layer: "bottom" },
  "R_FAULT_PU": { pcbX: "-31.50mm", pcbY: "1.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_BBP": { pcbX: "-31.50mm", pcbY: "-3.50mm", pcbRotation: 0.0, layer: "bottom" },
  "F0": { pcbX: "-36.50mm", pcbY: "-9.50mm", pcbRotation: 0.0, layer: "bottom" },
  "C_BAT": { pcbX: "-23.50mm", pcbY: "-9.50mm", pcbRotation: 0.0, layer: "bottom" },
  "F1": { pcbX: "-36.50mm", pcbY: "-12.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB1": { pcbX: "-32.00mm", pcbY: "-12.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC1": { pcbX: "-27.50mm", pcbY: "-12.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC1": { pcbX: "-23.50mm", pcbY: "-12.00mm", pcbRotation: 0.0, layer: "bottom" },
  "F2": { pcbX: "-36.50mm", pcbY: "-14.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB2": { pcbX: "-32.00mm", pcbY: "-14.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC2": { pcbX: "-27.50mm", pcbY: "-14.20mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC2": { pcbX: "-23.50mm", pcbY: "-14.20mm", pcbRotation: 0.0, layer: "bottom" },
  "F3": { pcbX: "-36.50mm", pcbY: "-16.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB3": { pcbX: "-32.00mm", pcbY: "-16.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC3": { pcbX: "-27.50mm", pcbY: "-16.40mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC3": { pcbX: "-23.50mm", pcbY: "-16.40mm", pcbRotation: 0.0, layer: "bottom" },
  "F4": { pcbX: "-36.50mm", pcbY: "-18.60mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB4": { pcbX: "-32.00mm", pcbY: "-18.60mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC4": { pcbX: "-27.50mm", pcbY: "-18.60mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC4": { pcbX: "-23.50mm", pcbY: "-18.60mm", pcbRotation: 0.0, layer: "bottom" },
  "F5": { pcbX: "-36.50mm", pcbY: "-20.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB5": { pcbX: "-32.00mm", pcbY: "-20.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC5": { pcbX: "-27.50mm", pcbY: "-20.80mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC5": { pcbX: "-23.50mm", pcbY: "-20.80mm", pcbRotation: 0.0, layer: "bottom" },
  "F6": { pcbX: "-36.50mm", pcbY: "-23.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB6": { pcbX: "-32.00mm", pcbY: "-23.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC6": { pcbX: "-27.50mm", pcbY: "-23.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC6": { pcbX: "-23.50mm", pcbY: "-23.00mm", pcbRotation: 0.0, layer: "bottom" },
  "F7": { pcbX: "-36.50mm", pcbY: "-25.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB7": { pcbX: "-32.00mm", pcbY: "-25.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC7": { pcbX: "-27.50mm", pcbY: "-25.20mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC7": { pcbX: "-23.50mm", pcbY: "-25.20mm", pcbRotation: 0.0, layer: "bottom" },
  "F8": { pcbX: "-36.50mm", pcbY: "-27.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB8": { pcbX: "-32.00mm", pcbY: "-27.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC8": { pcbX: "-27.50mm", pcbY: "-27.40mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC8": { pcbX: "-23.50mm", pcbY: "-27.40mm", pcbRotation: 0.0, layer: "bottom" },
  "C_CVDD": { pcbX: "-20.50mm", pcbY: "8.00mm", pcbRotation: 0.0, layer: "top" },
  "C_AVDD": { pcbX: "-8.00mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_REF": { pcbX: "-5.50mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_LDOIN": { pcbX: "-23.00mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_NEG5V": { pcbX: "-20.50mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMHP": { pcbX: "-13.00mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMHN": { pcbX: "-10.50mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMLP": { pcbX: "-18.00mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "C_COMLN": { pcbX: "-15.50mm", pcbY: "8.00mm", pcbRotation: 90.0, layer: "bottom" },
  "F9": { pcbX: "-37.50mm", pcbY: "-30.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB9": { pcbX: "-33.00mm", pcbY: "-30.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC9": { pcbX: "-28.50mm", pcbY: "-30.20mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC9": { pcbX: "-24.00mm", pcbY: "-30.20mm", pcbRotation: 0.0, layer: "bottom" },
  "F10": { pcbX: "-37.50mm", pcbY: "-32.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB10": { pcbX: "-33.00mm", pcbY: "-32.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC10": { pcbX: "-28.50mm", pcbY: "-32.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC10": { pcbX: "-24.00mm", pcbY: "-32.00mm", pcbRotation: 0.0, layer: "bottom" },
  "F11": { pcbX: "-37.50mm", pcbY: "-33.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB11": { pcbX: "-33.00mm", pcbY: "-33.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC11": { pcbX: "-28.50mm", pcbY: "-33.80mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC11": { pcbX: "-24.00mm", pcbY: "-33.80mm", pcbRotation: 0.0, layer: "bottom" },
  "F12": { pcbX: "-37.50mm", pcbY: "-35.60mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB12": { pcbX: "-33.00mm", pcbY: "-35.60mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC12": { pcbX: "-28.50mm", pcbY: "-35.60mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC12": { pcbX: "-24.00mm", pcbY: "-35.60mm", pcbRotation: 0.0, layer: "bottom" },
  "F13": { pcbX: "-37.50mm", pcbY: "-37.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB13": { pcbX: "-33.00mm", pcbY: "-37.40mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC13": { pcbX: "-28.50mm", pcbY: "-37.40mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC13": { pcbX: "-24.00mm", pcbY: "-37.40mm", pcbRotation: 0.0, layer: "bottom" },
  "F14": { pcbX: "-37.50mm", pcbY: "-39.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB14": { pcbX: "-33.00mm", pcbY: "-39.20mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC14": { pcbX: "-28.50mm", pcbY: "-39.20mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC14": { pcbX: "-24.00mm", pcbY: "-39.20mm", pcbRotation: 0.0, layer: "bottom" },
  "F15": { pcbX: "-37.50mm", pcbY: "-41.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB15": { pcbX: "-33.00mm", pcbY: "-41.00mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC15": { pcbX: "-28.50mm", pcbY: "-41.00mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC15": { pcbX: "-24.00mm", pcbY: "-41.00mm", pcbRotation: 0.0, layer: "bottom" },
  "F16": { pcbX: "-37.50mm", pcbY: "-42.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_CB16": { pcbX: "-33.00mm", pcbY: "-42.80mm", pcbRotation: 0.0, layer: "bottom" },
  "R_VC16": { pcbX: "-28.50mm", pcbY: "-42.80mm", pcbRotation: 0.0, layer: "bottom" },
  "C_VC16": { pcbX: "-24.00mm", pcbY: "-42.80mm", pcbRotation: 0.0, layer: "bottom" },
  "Q1": { pcbX: "-42.00mm", pcbY: "0.00mm", pcbRotation: -90.0, layer: "top" },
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
    <subcircuit preflightRoutingCheckPolicy="none" exposeNets name={name} pcbX="0mm" pcbY="0mm" schX={schX} schY={schY} showAsSchematicBox={showAsSchematicBox}>
        
        {/* ==========================================
           EXTERNAL INTERFACE PORTS
           ========================================== */}
        
        {/* Interface: Battery Stack Power */}
        <port name="BAT" direction="left" connectsTo="U1.pin1" />

        {/* Interface: Cell Taps (17 Taps: 0-16) */}
        {Array.from({ length: 17 }).map((_, i) => (
          <port key={`port_cell_tap_${i}`} name={`CELL_TAP_${i}`} direction="left" connectsTo={`F${i}.pin1`} />
        ))}

        {/* Interface: Daisy Chain Communications */}
        <port name="COM_HP" direction="right" connectsTo="C_COMHP.pin2" />
        <port name="COM_HN" direction="right" connectsTo="C_COMHN.pin2" />
        <port name="COM_LP" direction="right" connectsTo="C_COMLP.pin2" />
        <port name="COM_LN" direction="right" connectsTo="C_COMLN.pin2" />

        {/* Interface: Ancillary Signals / Power Rail Breakouts */}
        <port name="CVDD" direction="right" connectsTo="U1.pin45" />
        <port name="NFAULT" direction="right" connectsTo="U1.pin62" />

        {/* Interface: Thermistor Channels (8 Analog Inputs + VREF + GND) */}
        {Array.from({ length: 8 }).map((_, i) => (
          <port key={`port_ntc_${i + 1}`} name={`NTC_CH${i + 1}`} direction="right" connectsTo={`U1.pin${61 - i}`} />
        ))}
        <port name="VREF_NTC" direction="right" connectsTo="U1.pin51" />
        <port name="GND_NTC" direction="right" connectsTo="U1.pin65" />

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
          
          const cbPin = 2 + (16 - tapIndex) * 2;
          const vcPin = 3 + (16 - tapIndex) * 2;
          const prevVcPin = tapIndex === 1 ? 35 : 3 + (16 - (tapIndex - 1)) * 2;

          return (
            <React.Fragment key={`cell_tap_${tapIndex}`}>
               {tapIndex > 0 ? (
                 <React.Fragment>
                   {/* Balancing components */}
                   <resistor name={`R_CB${tapIndex}`} pcbX={p_cb?.pcbX} pcbY={p_cb?.pcbY} pcbRotation={p_cb?.pcbRotation} layer={p_cb?.layer} resistance="22ohm" footprint="0603" schX={-11} schY={yPos + 0.3} />
                   <trace name={`t_cbp_${tapIndex}`} from={`F${tapIndex}.pin1`} to={`R_CB${tapIndex}.pin1`} />
                   <trace name={`t_cbu_${tapIndex}`} from={`R_CB${tapIndex}.pin2`} to={`U1.pin${cbPin}`} />

                   {/* Sensing components */}
                   <BSMD0603_010_33V name={`F${tapIndex}`} pcbX={p_f?.pcbX} pcbY={p_f?.pcbY} pcbRotation={p_f?.pcbRotation} layer={p_f?.layer} schX={-12.5} schY={yPos} />
                   
                   <resistor name={`R_VC${tapIndex}`} pcbX={p_vc?.pcbX} pcbY={p_vc?.pcbY} pcbRotation={p_vc?.pcbRotation} layer={p_vc?.layer} resistance="1kohm" footprint="0603" schX={-9.5} schY={yPos - 0.3} />
                   <trace name={`t_fout_${tapIndex}`} from={`F${tapIndex}.pin2`} to={`R_VC${tapIndex}.pin1`} />
                   <trace name={`t_vcu_${tapIndex}`} from={`R_VC${tapIndex}.pin2`} to={tapIndex === 16 ? "VIA_VC16.bottom" : `U1.pin${vcPin}`} />
                   
                   <capacitor name={`C_VC${tapIndex}`} pcbX={p_cvc?.pcbX} pcbY={p_cvc?.pcbY} pcbRotation={p_cvc?.pcbRotation} layer={p_cvc?.layer} capacitance="100nF" footprint="0603" schX={-7} schY={yPos - 0.6} />
                   <trace name={`t_cvcu1_${tapIndex}`} from={`R_VC${tapIndex}.pin2`} to={`C_VC${tapIndex}.pin1`} />
                   <trace name={`t_cvcu2_${tapIndex}`} from={tapIndex === 1 ? 'F0.pin2' : `R_VC${tapIndex - 1}.pin2`} to={`C_VC${tapIndex}.pin2`} />
                 </React.Fragment>
               ) : (
                 /* Ground Tap */
                 <React.Fragment>
                   <BSMD0603_010_33V name={`F0`} pcbX={p_f?.pcbX} pcbY={p_f?.pcbY} pcbRotation={p_f?.pcbRotation} layer={p_f?.layer} schX={-12.5} schY={yPos} />
                   
                   <resistor name="R_CB0" pcbX="-32.00mm" pcbY="-9.50mm" pcbRotation={0.0} layer="bottom" resistance="22ohm" footprint="0603" schX={-11} schY={yPos + 0.3} />
                   <trace name="t_fin_0" from="F0.pin1" to="R_CB0.pin1" />
                   <trace name="t_cbu_0" from="R_CB0.pin2" to="U1.pin34" />

                   <trace name={`t_f0out`} from={`F0.pin2`} to={`U1.pin35`} />
                   <trace name={`t_vc0_avss`} from={`U1.pin35`} to={`U1.pin39`} />
                 </React.Fragment>
               )}
            </React.Fragment>
          );
        })}

        {/* Power Supply Components */}
        
        {/* Dedicated Escape Via for Cell Tap 16 Sense Line */}
        <via name="VIA_VC16" pcbX="-20.75mm" pcbY="-10.72mm" holeDiameter="0.3mm" outerDiameter="0.6mm" fromLayer="bottom" toLayer="top" />
        <trace name="t_vcu_16_esc" from="VIA_VC16.top" to="U1.pin3" />

        <capacitor name="C_BAT" pcbX={BMM_PLACEMENTS["C_BAT"].pcbX} pcbY={BMM_PLACEMENTS["C_BAT"].pcbY} pcbRotation={BMM_PLACEMENTS["C_BAT"].pcbRotation} layer={BMM_PLACEMENTS["C_BAT"].layer} capacitance="10uF" footprint="0603" schX={-3} schY={6} />
        <trace name="t_u1_1_cbat1" from="U1.pin1" to="C_BAT.pin1" />
        <trace name="t_u1_39_cbat2" from="U1.pin39" to="C_BAT.pin2" />

        <capacitor name="C_LDOIN" pcbX={BMM_PLACEMENTS["C_LDOIN"].pcbX} pcbY={BMM_PLACEMENTS["C_LDOIN"].pcbY} pcbRotation={BMM_PLACEMENTS["C_LDOIN"].pcbRotation} layer={BMM_PLACEMENTS["C_LDOIN"].layer} capacitance="0.1uF" footprint="0603" schX={-4.5} schY={4.5} />
        <trace name="t_u1_1_q1c" from="U1.pin1" to="Q1.pin2" />
        <trace name="t_u1_48_q1b" from="U1.pin48" to="Q1.pin1" />
        <trace name="t_q1e_u1_47" from="Q1.pin3" to="U1.pin47" />
        <trace name="t_u1_47_cldoin1" from="U1.pin47" to="C_LDOIN.pin1" />
        <trace name="t_u1_39_cldoin2" from="U1.pin39" to="C_LDOIN.pin2" />

        {/* Internal LDO Decoupling - Grouped near U1 */}
        <capacitor name="C_AVDD" pcbX={BMM_PLACEMENTS["C_AVDD"].pcbX} pcbY={BMM_PLACEMENTS["C_AVDD"].pcbY} pcbRotation={BMM_PLACEMENTS["C_AVDD"].pcbRotation} layer={BMM_PLACEMENTS["C_AVDD"].layer} capacitance="1uF" footprint="0603" schX={3} schY={4.5} />
        <trace name="t_u1_38_cavdd1" from="U1.pin38" to="C_AVDD.pin1" />
        <trace name="t_u1_39_cavdd2" from="U1.pin39" to="C_AVDD.pin2" />

        <capacitor name="C_DVDD" pcbX={BMM_PLACEMENTS["C_DVDD"].pcbX} pcbY={BMM_PLACEMENTS["C_DVDD"].pcbY} pcbRotation={BMM_PLACEMENTS["C_DVDD"].pcbRotation} layer={BMM_PLACEMENTS["C_DVDD"].layer} capacitance="1uF" footprint="0603" schX={3.75} schY={5.25} />
        <trace name="t_u1_49_cdvdd1" from="U1.pin49" to="C_DVDD.pin1" />
        <trace name="t_u1_39_cdvdd2" from="U1.pin39" to="C_DVDD.pin2" />

        <capacitor name="C_CVDD" pcbX={BMM_PLACEMENTS["C_CVDD"].pcbX} pcbY={BMM_PLACEMENTS["C_CVDD"].pcbY} pcbRotation={BMM_PLACEMENTS["C_CVDD"].pcbRotation} layer={BMM_PLACEMENTS["C_CVDD"].layer} capacitance="1uF" footprint="0603" schX={4.5} schY={6} />
        <trace name="t_u1_45_ccvdd1" from="U1.pin45" to="C_CVDD.pin1" />
        <trace name="t_u1_39_ccvdd2" from="U1.pin39" to="C_CVDD.pin2" />

        <capacitor name="C_REF" pcbX={BMM_PLACEMENTS["C_REF"].pcbX} pcbY={BMM_PLACEMENTS["C_REF"].pcbY} pcbRotation={BMM_PLACEMENTS["C_REF"].pcbRotation} layer={BMM_PLACEMENTS["C_REF"].layer} capacitance="1uF" footprint="0603" schX={5.25} schY={6.75} />
        <trace name="t_u1_37_cref1" from="U1.pin37" to="C_REF.pin1" />
        <trace name="t_u1_36_cref2" from="U1.pin36" to="C_REF.pin2" />
        <trace name="t_u1_36_u1_39" from="U1.pin36" to="U1.pin39" />

        <capacitor name="C_BBP" pcbX={BMM_PLACEMENTS["C_BBP"].pcbX} pcbY={BMM_PLACEMENTS["C_BBP"].pcbY} pcbRotation={BMM_PLACEMENTS["C_BBP"].pcbRotation} layer={BMM_PLACEMENTS["C_BBP"].layer} capacitance="1uF" footprint="0603" schX={6} schY={7.5} />
        <trace name="t_u1_64_cbbp1" from="U1.pin64" to="C_BBP.pin1" />
        <trace name="t_u1_63_cbbp2" from="U1.pin63" to="C_BBP.pin2" />

        <capacitor name="C_NEG5V" pcbX={BMM_PLACEMENTS["C_NEG5V"].pcbX} pcbY={BMM_PLACEMENTS["C_NEG5V"].pcbY} pcbRotation={BMM_PLACEMENTS["C_NEG5V"].pcbRotation} layer={BMM_PLACEMENTS["C_NEG5V"].layer} capacitance="1uF" footprint="0603" schX={6.75} schY={8.25} />
        <trace name="t_u1_44_cneg5v1" from="U1.pin44" to="C_NEG5V.pin1" />
        <trace name="t_u1_39_cneg5v2" from="U1.pin39" to="C_NEG5V.pin2" />

        {/* Daisy Chain Capacitors to Ports */}
        <capacitor name="C_COMHP" pcbX={BMM_PLACEMENTS["C_COMHP"].pcbX} pcbY={BMM_PLACEMENTS["C_COMHP"].pcbY} pcbRotation={BMM_PLACEMENTS["C_COMHP"].pcbRotation} layer={BMM_PLACEMENTS["C_COMHP"].layer} capacitance="100nF" footprint="0603" schX={-6} schY={16} />
        <trace name="t_u1_43_ccomhp1" from="U1.pin43" to="C_COMHP.pin1" />

        <capacitor name="C_COMHN" pcbX={BMM_PLACEMENTS["C_COMHN"].pcbX} pcbY={BMM_PLACEMENTS["C_COMHN"].pcbY} pcbRotation={BMM_PLACEMENTS["C_COMHN"].pcbRotation} layer={BMM_PLACEMENTS["C_COMHN"].layer} capacitance="100nF" footprint="0603" schX={-2} schY={16} />
        <trace name="t_u1_42_ccomhn1" from="U1.pin42" to="C_COMHN.pin1" />

        <capacitor name="C_COMLP" pcbX={BMM_PLACEMENTS["C_COMLP"].pcbX} pcbY={BMM_PLACEMENTS["C_COMLP"].pcbY} pcbRotation={BMM_PLACEMENTS["C_COMLP"].pcbRotation} layer={BMM_PLACEMENTS["C_COMLP"].layer} capacitance="100nF" footprint="0603" schX={-2} schY={14.5} />
        <trace name="t_u1_40_ccomlp1" from="U1.pin40" to="C_COMLP.pin1" />

        <capacitor name="C_COMLN" pcbX={BMM_PLACEMENTS["C_COMLN"].pcbX} pcbY={BMM_PLACEMENTS["C_COMLN"].pcbY} pcbRotation={BMM_PLACEMENTS["C_COMLN"].pcbRotation} layer={BMM_PLACEMENTS["C_COMLN"].layer} capacitance="100nF" footprint="0603" schX={-6} schY={14.5} />
        <trace name="t_u1_41_ccomln1" from="U1.pin41" to="C_COMLN.pin1" />

        {/* Ground Infrastructure & Returns */}
        <trace name="t_u1_39_u1_50" from="U1.pin39" to="U1.pin50" />
        <trace name="t_u1_50_u1_46" from="U1.pin50" to="U1.pin46" />
        <trace name="t_u1_46_u1_65" from="U1.pin46" to="U1.pin65" />

        {/* Ancillary Passive Pull-ups & Routing */}
        <resistor name="R_FAULT_PU" pcbX={BMM_PLACEMENTS["R_FAULT_PU"].pcbX} pcbY={BMM_PLACEMENTS["R_FAULT_PU"].pcbY} pcbRotation={BMM_PLACEMENTS["R_FAULT_PU"].pcbRotation} layer={BMM_PLACEMENTS["R_FAULT_PU"].layer} resistance="10kohm" footprint="0603" schX={7.5} schY={10.5} />
        <trace name="t_u1_45_rfpu1" from="U1.pin45" to="R_FAULT_PU.pin1" />
        <trace name="t_u1_62_rfpu2" from="U1.pin62" to="R_FAULT_PU.pin2" />

        {/* Thermistor Network Routing */}
        {Array.from({ length: 8 }).map((_, i) => {
          const gpioIndex = i + 1;
          const yPos = 5.25 - i * 1.5;
          const u1Pin = 62 - gpioIndex; 
          const p_pu = BMM_PLACEMENTS[`R_PU_GPIO${gpioIndex}`];
          return (
            <React.Fragment key={`ntc_pullup_${gpioIndex}`}>
              <resistor name={`R_PU_GPIO${gpioIndex}`} pcbX={p_pu?.pcbX} pcbY={p_pu?.pcbY} pcbRotation={p_pu?.pcbRotation} layer={p_pu?.layer} resistance="10kohm" footprint="0603" schX={10.5} schY={yPos} />
              <trace name={`t_u1_51_rpu1_${gpioIndex}`} from="U1.pin51" to={`R_PU_GPIO${gpioIndex}.pin1`} />
              <trace name={`t_u1_${u1Pin}_rpu2_${gpioIndex}`} from={`U1.pin${u1Pin}`} to={`R_PU_GPIO${gpioIndex}.pin2`} />
            </React.Fragment>
          );
        })}
    </subcircuit>
  );
};

export default BmsMonitorModule;