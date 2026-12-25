import { BmsMonitorModule } from "../../modules/bms-monitor-module/bms-monitor-module";
import { CommunicationBridge } from "../../modules/communication-bridge/communication-bridge";
import { CurrentSensing } from "../../modules/current-sensing/current-sensing";
import { HighVoltagePowerSupply } from "../../modules/high-voltage-power-supply/high-voltage-power-supply";
import { SwitchingCircuit } from "../../modules/switching_circuit/switching_circuit";

/**
 * power-circuit
 * 
 * Integrates:
 * - bms-monitor-module: Cell monitoring and balancing
 * - high-voltage-power-supply: Logic power from traction bus
 * - current-sensing: Isolated pack current measurement
 * - switching-circuit: Isolated low-side power switching and shunt
 * - communication-bridge: Isolated host-to-daisy-chain interface
 */
export const PowerCircuit = () => {
  return (
    <board width="100mm" height="100mm" routingDisabled={false} autorouter="auto-local" routeRemaining={true}>
      {/* 1. Module Instantiation */}
      <BmsMonitorModule 
        name="BMM" 
        schX={0} 
        schY={0} 
        showAsSchematicBox={true} 
      />
      <CommunicationBridge 
        name="CB" 
        schX={10} 
        schY={0} 
        showAsSchematicBox={true} 
      />
      <CurrentSensing 
        name="CS" 
        schX={0} 
        schY={-5} 
        showAsSchematicBox={true} 
      />
      <HighVoltagePowerSupply 
        name="HVPS" 
        schX={-5} 
        schY={-5} 
        showAsSchematicBox={true} 
      />
      <SwitchingCircuit 
        name="SWC"
        schX={6.2}
        schY={-5}
        showAsSchematicBox={true}
      />

      {/* 2. External System Interface Connectors */}

      {/* Dedicated High-Voltage / High-Current Connectors */}
      <pinheader 
        name="J_HV_POS" pcbX="46.00mm" pcbY="36.00mm" pcbRotation={0.0} 
        pinCount={1} 
        pinLabels={["HV_BUS_POS"]} 
        schX={-8} 
        schY={-4} 
      />
      <pinheader 
        name="J_HV_NEG" pcbX="46.00mm" pcbY="-36.00mm" pcbRotation={0.0} 
        pinCount={1} 
        pinLabels={["HV_BUS_NEG"]} 
        schX={-8} 
        schY={-6} 
      />
      <pinheader 
        name="J_PACK_NEG" pcbX="46.00mm" pcbY="42.00mm" pcbRotation={0.0} 
        pinCount={1} 
        pinLabels={["PACK_NEG"]} 
        schX={10} 
        schY={-5} 
        schRotation={180}
      />
      
      {/* Connector for Control Circuit (MCU & LVPS) */}
      <pinheader
        name="J_CTRL" pcbX="-46.00mm" pcbY="26.99mm" pcbRotation={90.0}
        pinCount={13}
        pinLabels={[
          "BAT_12V", "VIO_3V3", "GND_LV", 
          "CS_OUT", "HOST_SCLK", "HOST_nCS", "HOST_MOSI", "HOST_MISO",
          "HOST_CTRL_CHG", "HOST_CTRL_DSG", "HOST_STAT_CHG", "HOST_STAT_DSG",
          "HOST_NFAULT"
        ]}
        schX={5}
        schY={0}
      />

      {/* Connector for Battery Stack Cell Taps (0-16) */}
      <pinheader
        name="J_CELLS" pcbX="-21.91mm" pcbY="-45.50mm" pcbRotation={0.0}
        pinCount={17}
        pinLabels={Array.from({ length: 17 }).map((_, i) => `CELL_TAP_${i}`)}
        schX={-5}
        schY={-0.1}
      />

      {/* Connector for Thermistor Sensors (8x NTC + VREF + GND) */}
      <pinheader
        name="J_NTC" pcbX="-46.00mm" pcbY="-30.80mm" pcbRotation={90.0}
        pinCount={10}
        pinLabels={[
          "NTC_CH1", "NTC_CH2", "NTC_CH3", "NTC_CH4", 
          "NTC_CH5", "NTC_CH6", "NTC_CH7", "NTC_CH8", 
          "VREF_NTC", "GND_NTC"
        ]}
        schX={-5}
        schY={5}
      />

      {/* 3. Inter-Module and External Routing */}
      
      {/* --- Power Distribution --- */}
      {/* HV Inflow */}
      <trace name="t_hv_pos" path={[".J_HV_POS .pin1", ".HVPS .HV_IN_POS"]} />
      
      {/* Common HV Negative Return / System HV Reference */}
      <trace name="t_hv_neg_1" path={[".J_HV_NEG .pin1", ".SWC .BAT_NEG"]} thickness="2.5mm" />
      <trace name="t_hv_neg_2" path={[".SWC .BAT_NEG", ".HVPS .HV_IN_NEG"]} />
      <trace name="t_hv_neg_3" path={[".SWC .BAT_NEG", ".SWC .GND_B"]} />
      <trace name="t_hv_neg_4" path={[".SWC .GND_B", ".CS .GND1"]} />
      <trace name="t_hv_neg_5" path={[".CS .GND1", ".BMM .CELL_TAP_0"]} />
      
      {/* Isolated 5V Rail for Current Sensing Hot-side */}
      <trace name="t_vdd1_iso" path={[".HVPS .VDD1_5V", ".CS .VDD1"]} />
      
      {/* Gate Drive Supply */}
      <trace name="t_vdd12v_iso" path={[".HVPS .VDD_12V_GATE", ".SWC .VDD_12V_GATE"]} />

      {/* Logic Power Rails (Shared with Communication Bridge and Current Sense Cold-side) */}
      <trace name="t_bat_12v" path={[".J_CTRL .pin1", ".CB .BAT"]} />
      <trace name="t_vio_3v3_1" path={[".J_CTRL .pin2", ".CB .VIO"]} />
      <trace name="t_vio_3v3_2" path={[".CB .VIO", ".CS .VDD2"]} />
      <trace name="t_gnd_lv_1" path={[".J_CTRL .pin3", ".CB .GND"]} />
      <trace name="t_gnd_lv_2" path={[".CB .GND", ".CS .GND2"]} />
      <trace name="t_gnd_lv_3" path={[".CS .GND2", ".SWC .GND_LV"]} />

      {/* Pack Return */}
      <trace name="t_pack_neg" path={[".SWC .PACK_NEG", ".J_PACK_NEG .pin1"]} thickness="1.5mm" />

      {/* --- Signal Interconnects --- */}
      
      {/* Daisy Chain (Head Node and Return Loop) */}
      <trace name="t_daisy_p" path={[".CB .COMH_P", ".BMM .COM_LP"]} />
      <trace name="t_daisy_n" path={[".CB .COMH_N", ".BMM .COM_LN"]} />
      <trace name="t_daisy_ret_p" path={[".BMM .COM_HP", ".CB .COML_P"]} />
      <trace name="t_daisy_ret_n" path={[".BMM .COM_HN", ".CB .COML_N"]} />

      {/* Integrated Shunt Sensing */}
      <trace name="t_shunt_p" path={[".SWC .SRP", ".CS .SRP_IN"]} />
      <trace name="t_shunt_n" path={[".SWC .SRN", ".CS .SRN_IN"]} />

      {/* Cell Tap Voltage Sensing & Balancing Paths */}
      {Array.from({ length: 17 }).map((_, i) => (
        <trace key={`t_tap_${i}`} path={[`.J_CELLS .pin${i+1}`, `.BMM .CELL_TAP_${i}`]} />
      ))}
      
      {/* Thermistor Routing */}
      {Array.from({ length: 8 }).map((_, i) => (
        <trace key={`t_ntc_${i+1}`} path={[`.J_NTC .pin${i+1}`, `.BMM .NTC_CH${i+1}`]} />
      ))}
      <trace name="t_ntc_vref" path={[".J_NTC .pin9", ".BMM .VREF_NTC"]} />
      <trace name="t_ntc_gnd" path={[".J_NTC .pin10", ".BMM .GND_NTC"]} />
      
      {/* Power Monitor Module from top of stack potential */}
      <trace name="t_bmm_pwr" path={[".BMM .BAT", ".BMM .CELL_TAP_16"]} />

      {/* --- System Controller / MCU Interface Breakouts --- */}
      <trace name="t_cs_analog_out" path={[".CS .ISOLATED_CURR_OUT", ".J_CTRL .pin4"]} />
      <trace name="t_spi_sclk" path={[".CB .SCLK", ".J_CTRL .pin5"]} />
      <trace name="t_spi_ncs" path={[".CB .nCS", ".J_CTRL .pin6"]} />
      <trace name="t_spi_mosi" path={[".CB .MOSI", ".J_CTRL .pin7"]} />
      <trace name="t_spi_miso" path={[".CB .MISO", ".J_CTRL .pin8"]} />

      {/* Switching Circuit Breakouts */}
      <trace name="t_swc_ctrl_chg" path={[".SWC .CTRL_CHG", ".J_CTRL .pin9"]} />
      <trace name="t_swc_ctrl_dsg" path={[".SWC .CTRL_DSG", ".J_CTRL .pin10"]} />

      {/* System Fault Indicator */}
      <trace name="t_cb_nfault" path={[".CB .NFAULT", ".J_CTRL .pin13"]} />

      {/* Test Point Silkscreen Markings */}
      <silkscreentext text="TP_IN_CHG" pcbX="2.83mm" pcbY="24.00mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_OUT_CHG" pcbX="8.76mm" pcbY="34.00mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_IN_DSG" pcbX="-6.92mm" pcbY="28.00mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_OUT_DSG" pcbX="8.89mm" pcbY="2.00mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_3V3" pcbX="-27.78mm" pcbY="13.25mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_12V" pcbX="-44.16mm" pcbY="16.05mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_GND_LV" pcbX="-43.04mm" pcbY="18.93mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_12V_GATE" pcbX="-6.88mm" pcbY="3.92mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_VDD1_5V" pcbX="-8.34mm" pcbY="0.26mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_GND_HV" pcbX="5.00mm" pcbY="0.14mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_ISENSE" pcbX="-16.10mm" pcbY="-19.75mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_SPI_CLK" pcbX="-17.50mm" pcbY="14.83mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_SPI_MOSI" pcbX="-16.02mm" pcbY="19.59mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_SPI_MISO" pcbX="-17.43mm" pcbY="13.08mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_SPI_CS" pcbX="-16.90mm" pcbY="10.95mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_DVDD_1V8" pcbX="-20.71mm" pcbY="16.05mm" fontSize="0.6mm" layer="top" />
      <silkscreentext text="TP_CVDD_5V" pcbX="-18.92mm" pcbY="20.85mm" fontSize="0.6mm" layer="top" />

    </board>
  );
};

export default PowerCircuit;
