import { STM32F411CEU6 } from "./imports/STM32F411CEU6"
import { TLV3201AIDBVR } from "./imports/TLV3201AIDBVR"
import { NC7SZ08M5X } from "./imports/NC7SZ08M5X"

interface ModuleProps {
  name?: string;
  schX?: number;
  schY?: number;
  pcbX?: string | number;
  pcbY?: string | number;
  showAsSchematicBox?: boolean;
}

export const MicrocontrollerModule = ({ name, schX, schY, showAsSchematicBox }:ModuleProps) => {
  return (
    <subcircuit exposeNets name={name} showAsSchematicBox={showAsSchematicBox} schX={schX} schY={schY} pcbX={0} pcbY={0}>
      {/* 1. Module Ports (Automatically route to target pins) */}
      <port name="SWDIO" direction="left" connectsTo={["U1.pin34"]} />
      <port name="SWCLK" direction="left" connectsTo={["U1.pin37"]} />
      <port name="NRST" direction="left" connectsTo={["C10.pin1"]} />
      <port name="GND" direction="left" connectsTo={["C10.pin2"]} />
      <port name="3V3" direction="left" connectsTo={["C6.pin1"]} />

      <port name="ADC_IN" direction="right" connectsTo={["R3.pin1", "R6.pin1"]} />
      <port name="UART_TX" direction="right" connectsTo={["U1.pin30"]} />
      <port name="UART_RX" direction="right" connectsTo={["U1.pin31"]} />
      <port name="SPI_SCK" direction="right" connectsTo={["U1.pin15"]} />
      <port name="SPI_MISO" direction="right" connectsTo={["U1.pin16"]} />
      <port name="SPI_MOSI" direction="right" connectsTo={["U1.pin17"]} />
      <port name="SPI_CS" direction="right" connectsTo={["U1.pin14"]} />
      <port name="SYNC_GPIO" direction="right" connectsTo={["U1.pin21"]} />
      <port name="NFAULT" direction="right" connectsTo={["U1.pin18"]} />
      <port name="CTRL_CHG" direction="right" connectsTo={["U3.pin4"]} />
      <port name="CTRL_DSG" direction="right" connectsTo={["U4.pin4"]} />

      {/* 2. Microcontroller */}
      <STM32F411CEU6 name="U1" pcbX="4.00mm" pcbY="11.29mm" pcbRotation={0.0} schX={0} schY={0} />
      
      {/* 3. Decoupling Capacitors */}
      <capacitor name="C1" pcbX="11.50mm" pcbY="14.50mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0402" schX={-5} schY={2} maxDecouplingTraceLength={100} />
      <capacitor name="C2" pcbX="11.50mm" pcbY="17.00mm" pcbRotation={0.0} layer="bottom" capacitance="4.7uF" footprint="0603" schX={-5} schY={3} maxDecouplingTraceLength={100} />
      <capacitor name="C3" pcbX="2.00mm" pcbY="18.00mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0402" schX={0} schY={7} maxDecouplingTraceLength={100} />
      <capacitor name="C4" pcbX="5.00mm" pcbY="18.00mm" pcbRotation={0.0} layer="bottom" capacitance="4.7uF" footprint="0603" schX={0} schY={8} maxDecouplingTraceLength={100} />
      <capacitor name="C5" pcbX="-4.00mm" pcbY="8.50mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0402" schX={2} schY={2} maxDecouplingTraceLength={100} />
      <capacitor name="C6" pcbX="-4.00mm" pcbY="6.00mm" pcbRotation={0.0} layer="bottom" capacitance="4.7uF" footprint="0603" schX={2} schY={3} maxDecouplingTraceLength={100} />
      <capacitor name="C7" pcbX="11.50mm" pcbY="11.50mm" pcbRotation={0.0} layer="bottom" capacitance="2.2uF" footprint="0603" schX={-2} schY={-2} maxDecouplingTraceLength={100} />

      {/* 4. Oscillator (8MHz HSE) */}
      <crystal name="X1" pcbX="4.00mm" pcbY="4.00mm" pcbRotation={0.0} frequency="8MHz" loadCapacitance="20pF" footprint="crystal_smd_3225" schX={4} schY={0} maxTraceLength={50} />
      <capacitor name="C8" pcbX="0.67mm" pcbY="4.00mm" pcbRotation={0.0} capacitance="22pF" footprint="0402" schX={4} schY={-1} />
      <capacitor name="C9" pcbX="7.33mm" pcbY="4.00mm" pcbRotation={0.0} capacitance="22pF" footprint="0402" schX={5} schY={-1} />

      {/* 5. Passive Support */}
      <resistor name="R1" pcbX="-4.00mm" pcbY="16.00mm" pcbRotation={0.0} layer="bottom" resistance="10kohm" footprint="0402" schX={-2} schY={-3} /> {/* BOOT0 pull-down */}
      <resistor name="R2" pcbX="-4.00mm" pcbY="13.50mm" pcbRotation={0.0} layer="bottom" resistance="10kohm" footprint="0402" schX={-4} schY={-5} /> {/* NRST pull-up */}
      <capacitor name="C10" pcbX="-2.00mm" pcbY="11.00mm" pcbRotation={0.0} layer="bottom" capacitance="0.1uF" footprint="0402" schX={-5} schY={-2} maxDecouplingTraceLength={100} /> {/* NRST cap */}

      {/* 6. ADC Input Filter */}
      <resistor name="R3" pcbX="11.50mm" pcbY="8.50mm" pcbRotation={0.0} layer="bottom" resistance="1kohm" footprint="0402" schX={8} schY={0} />
      <capacitor name="C11" pcbX="11.50mm" pcbY="6.00mm" pcbRotation={0.0} layer="bottom" capacitance="100nF" footprint="0402" schX={8} schY={1} />

      {/* 7. Fast Hardware Overcurrent Protection Circuit */}
      <TLV3201AIDBVR name="U2" pcbX="-14.01mm" pcbY="5.99mm" pcbRotation={0.0} schX={11} schY={-2} /> {/* High-Speed Comparator */}
      <NC7SZ08M5X name="U3" pcbX="-8.01mm" pcbY="5.99mm" pcbRotation={0.0} schX={15.5} schY={-2} />    {/* High-Speed AND Gate (CHG) */}
      <NC7SZ08M5X name="U4" pcbX="-8.01mm" pcbY="11.99mm" pcbRotation={0.0} schX={13} schY={0} />     {/* High-Speed AND Gate (DSG) */}
      <resistor name="R4" pcbX="-14.00mm" pcbY="9.50mm" pcbRotation={0.0} layer="bottom" resistance="10kohm" footprint="0402" schX={8} schY={-5} />  {/* Precision Reference Divider R1 */}
      <resistor name="R5" pcbX="-14.00mm" pcbY="12.50mm" pcbRotation={0.0} layer="bottom" resistance="91kohm" footprint="0402" schX={10} schY={-5} /> {/* Precision Reference Divider R2 (90.1% VDD) */}
      <resistor name="R6" pcbX="-8.00mm" pcbY="9.50mm" pcbRotation={0.0} layer="bottom" resistance="100ohm" footprint="0402" schX={6} schY={-3} />  {/* Fast Path Filter Resistor */}
      <capacitor name="C12" pcbX="-8.00mm" pcbY="15.00mm" pcbRotation={0.0} layer="bottom" capacitance="100pF" footprint="0402" schX={6} schY={-2} /> {/* Fast Path Filter Capacitor (tau ~ 10ns) */}

      {/* 7. Internal Power Connections (3V3 Net) */}
      <trace name="t3v3_2" path={["C6.pin1", "C5.pin1"]} />
      <trace name="t3v3_3" path={["C5.pin1", "C4.pin1"]} />
      <trace name="t3v3_4" path={["C4.pin1", "C3.pin1"]} />
      <trace name="t3v3_5" path={["C3.pin1", "C2.pin1"]} />
      <trace name="t3v3_6" path={["C2.pin1", "C1.pin1"]} />
      <trace name="t3v3_7" path={["C1.pin1", "U1.pin24"]} />
      <trace name="t3v3_8" path={["U1.pin24", "U1.pin36"]} />
      <trace name="t3v3_9" path={["U1.pin36", "U1.pin48"]} />
      <trace name="t3v3_10" path={["U1.pin48", "R2.pin1"]} />
      <trace name="t3v3_comp" path={["R2.pin1", "U2.pin5"]} />
      <trace name="t3v3_gate_chg" path={["U2.pin5", "U3.pin5"]} />
      <trace name="t3v3_gate_dsg" path={["U3.pin5", "U4.pin5"]} />
      <trace name="t3v3_ref" path={["U2.pin5", "R4.pin1"]} />
      
      {/* 7. Internal Ground Connections (GND Net) */}
      <trace name="tgnd_2" path={["C10.pin2", "C9.pin2"]} />
      <trace name="tgnd_3" path={["C9.pin2", "C8.pin2"]} />
      <trace name="tgnd_4" path={["C8.pin2", "C6.pin2"]} />
      <trace name="tgnd_5" path={["C6.pin2", "C5.pin2"]} />
      <trace name="tgnd_6" path={["C5.pin2", "C4.pin2"]} />
      <trace name="tgnd_7" path={["C4.pin2", "C3.pin2"]} />
      <trace name="tgnd_8" path={["C3.pin2", "C2.pin2"]} />
      <trace name="tgnd_9" path={["C2.pin2", "C1.pin2"]} />
      <trace name="tgnd_10" path={["C1.pin2", "U1.pin23"]} />
      <trace name="tgnd_11" path={["U1.pin23", "U1.pin35"]} />
      <trace name="tgnd_12" path={["U1.pin35", "U1.pin47"]} />
      <trace name="tgnd_13" path={["U1.pin47", "R1.pin2"]} />
      
      {/* 8. Auxiliary/Analog Internal Connections */}
      <trace name="tvcap_1" path={["U1.pin22", "C7.pin1"]} />
      <trace name="tgnd_c7" path={["C7.pin2", "U1.pin23"]} />
      
      <trace name="txtal_1" path={["U1.pin5", "X1.pin1"]} />
      <trace name="txtal_2" path={["X1.pin1", "C8.pin1"]} />
      <trace name="txtal_3" path={["U1.pin6", "X1.pin2"]} />
      <trace name="txtal_4" path={["X1.pin2", "C9.pin1"]} />
      
      <trace name="tboot" path={["U1.pin44", "R1.pin1"]} />
      
      <trace name="tnrst_1" path={["U1.pin7", "R2.pin2"]} />
      <trace name="tnrst_2" path={["R2.pin2", "C10.pin1"]} />
      
      {/* 9. ADC Input Filter Connections */}
      <trace name="tadc_to_mcu" path={["R3.pin2", "U1.pin10"]} />
      <trace name="tadc_cap" path={["R3.pin2", "C11.pin1"]} />
      <trace name="tadc_gnd" path={["C11.pin2", "U1.pin23"]} />

      {/* 10. Fast Hardware Overcurrent Protection Connections */}
      <trace name="tfast_filter_in" path={["R3.pin1", "R6.pin1"]} />
      <trace name="tfast_filter_out" path={["R6.pin2", "U2.pin3"]} />
      <trace name="tfast_filter_cap" path={["R6.pin2", "C12.pin1"]} />
      <trace name="tref_div" path={["R4.pin2", "R5.pin1"]} />
      <trace name="tref_comp" path={["R4.pin2", "U2.pin4"]} />
      <trace name="tcomp_out_chg" path={["U2.pin1", "U3.pin2"]} />
      <trace name="tcomp_out_dsg" path={["U3.pin2", "U4.pin2"]} />
      <trace name="tmcu_chg_en" path={["U1.pin13", "U3.pin1"]} />
      <trace name="tmcu_dsg_en" path={["U1.pin11", "U4.pin1"]} />

      {/* 11. Additional Ground Connections for Protection Circuit */}
      <trace name="tgnd_prot_1" path={["U1.pin23", "C12.pin2"]} />
      <trace name="tgnd_prot_2" path={["C12.pin2", "U2.pin2"]} />
      <trace name="tgnd_prot_3" path={["U2.pin2", "R5.pin2"]} />
      <trace name="tgnd_prot_4" path={["R5.pin2", "U3.pin3"]} />
      <trace name="tgnd_prot_5" path={["U3.pin3", "U4.pin3"]} />
    </subcircuit>
  )
}
export default () => (
  <board width="50mm" height="50mm" routeRemaining={true}>
    <MicrocontrollerModule />
  </board>
)
