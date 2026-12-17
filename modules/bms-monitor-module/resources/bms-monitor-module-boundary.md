# Module Boundary: bms-monitor-module

> **System:** VHL Compiled Contract  
> **Document Version:** 1.0.0  
> **Primary Component(s):** BQ79616 16-Series Battery Monitor and Balancer IC  

---

## 1. Identity

| Field | Value |
|:---|:---|
| **Module Name** | `bms-monitor-module` |
| **Role / Description** | Performs synchronized 16-cell series voltage measurement, passive cell balancing, 8-channel NTC temperature sensing, and isolated differential daisy-chain communication. |
| **Primary Component(s)** | BQ79616 16-Series Battery Monitor and Balancer IC |

---

## 2. Port Definitions & Electrical Envelope

| Port ID | Name | Direction | Nature | Domain Ref | Voltage Envelope | Current Rating | Description |
|:---|:---|:---|:---|:---|:---|:---|:---|
| **P1.1** | `BAT` | INPUT | POWER | `HV_CELL_STACK` | 59.2V nom (16.0V - 80.0V) | 250 mA max | Main high-voltage power input from top of 16-cell battery stack. |
| **P1.2** | `AVSS` | PASSIVE | GROUND | `HV_CELL_STACK` | N/A | TBD | Local module analog and digital ground reference (connected to negative of lowest battery cell). |
| **P1.3** | `CELL_TAP_0` | BIDIRECTIONAL | GROUND | `HV_CELL_STACK` | N/A | 240 mA max | Cell tap 0 connection (cell 1 negative / stack bottom reference) with 100mA fuse protection and balancing return. |
| **P1.4** | `CELL_TAP_1` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 3.7V nom (0.0V - 5.0V) | 240 mA max | Cell tap 1 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.5** | `CELL_TAP_2` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 7.4V nom (0.0V - 10.0V) | 240 mA max | Cell tap 2 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.6** | `CELL_TAP_3` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 11.1V nom (0.0V - 15.0V) | 240 mA max | Cell tap 3 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.7** | `CELL_TAP_4` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 14.8V nom (0.0V - 20.0V) | 240 mA max | Cell tap 4 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.8** | `CELL_TAP_5` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 18.5V nom (0.0V - 25.0V) | 240 mA max | Cell tap 5 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.9** | `CELL_TAP_6` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 22.2V nom (0.0V - 30.0V) | 240 mA max | Cell tap 6 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.10** | `CELL_TAP_7` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 25.9V nom (0.0V - 35.0V) | 240 mA max | Cell tap 7 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.11** | `CELL_TAP_8` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 29.6V nom (0.0V - 40.0V) | 240 mA max | Cell tap 8 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.12** | `CELL_TAP_9` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 33.3V nom (0.0V - 45.0V) | 240 mA max | Cell tap 9 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.13** | `CELL_TAP_10` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 37.0V nom (0.0V - 50.0V) | 240 mA max | Cell tap 10 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.14** | `CELL_TAP_11` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 40.7V nom (0.0V - 55.0V) | 240 mA max | Cell tap 11 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.15** | `CELL_TAP_12` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 44.4V nom (0.0V - 60.0V) | 240 mA max | Cell tap 12 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.16** | `CELL_TAP_13` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 48.1V nom (0.0V - 65.0V) | 240 mA max | Cell tap 13 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.17** | `CELL_TAP_14` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 51.8V nom (0.0V - 70.0V) | 240 mA max | Cell tap 14 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.18** | `CELL_TAP_15` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 55.5V nom (0.0V - 75.0V) | 240 mA max | Cell tap 15 interface for voltage sensing (fused 1k/100nF RC filter) and passive balancing (22-ohm path). |
| **P1.19** | `CELL_TAP_16` | BIDIRECTIONAL | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 59.2V nom (0.0V - 80.0V) | 240 mA max | Cell tap 16 interface (top cell positive terminal) for voltage sensing and passive balancing. |
| **P2.1** | `COM_HP` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `ISOLATED_DAISY_CHAIN` | -2.5V - 2.5V | 10 mA max | High-side isolated daisy-chain positive differential communication line (AC-coupled via 100nF 2kV capacitor). |
| **P2.2** | `COM_HN` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `ISOLATED_DAISY_CHAIN` | -2.5V - 2.5V | 10 mA max | High-side isolated daisy-chain negative differential communication line (AC-coupled via 100nF 2kV capacitor). |
| **P2.3** | `COM_LP` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `ISOLATED_DAISY_CHAIN` | -2.5V - 2.5V | 10 mA max | Low-side isolated daisy-chain positive differential communication line (AC-coupled via 100nF 2kV capacitor). |
| **P2.4** | `COM_LN` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `ISOLATED_DAISY_CHAIN` | -2.5V - 2.5V | 10 mA max | Low-side isolated daisy-chain negative differential communication line (AC-coupled via 100nF 2kV capacitor). |
| **P3.1** | `CVDD` | OUTPUT | POWER | `HV_CELL_STACK` | 5.0V nom (4.75V - 5.25V) | 15 mA max | Regulated 5V output rail from internal LDO for powering external hot-side circuitry (e.g., AMC1301). |
| **P3.2** | `NFAULT` | OUTPUT | DIGITAL_DISCRETE | `HV_CELL_STACK` | 5.0V nom (0.0V - 5.5V) | 5 mA max | Active-low open-drain hardware fault status indicator. |
| **P4.1** | `VREF_NTC` | OUTPUT | POWER | `HV_CELL_STACK` | 5.0V nom (4.95V - 5.05V) | 10 mA max | Precision 5V reference output (TSREF) for biasing external NTC thermistor divider network. |
| **P4.2** | `GND_NTC` | PASSIVE | GROUND | `HV_CELL_STACK` | N/A | TBD | Ground return reference for external NTC thermistors (internally bonded to AVSS). |
| **P4.3** | `NTC_CH1` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 1 (GPIO1). |
| **P4.4** | `NTC_CH2` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 2 (GPIO2). |
| **P4.5** | `NTC_CH3` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 3 (GPIO3). |
| **P4.6** | `NTC_CH4` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 4 (GPIO4). |
| **P4.7** | `NTC_CH5` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 5 (GPIO5). |
| **P4.8** | `NTC_CH6` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 6 (GPIO6). |
| **P4.9** | `NTC_CH7` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 7 (GPIO7). |
| **P4.10** | `NTC_CH8` | INPUT | ANALOG_SINGLE_ENDED | `HV_CELL_STACK` | 2.5V nom (0.0V - 5.0V) | 1 mA max | External NTC temperature sensor analog input channel 8 (GPIO8). |

---

## 3. Ground Domains & Isolation References

| Domain ID | Description | 0V Reference Port |
|:---|:---|:---|
| `HV_CELL_STACK` | High-voltage 16-cell battery stack reference domain | `P1.2` |
| `ISOLATED_DAISY_CHAIN` | Galvanically isolated differential daisy-chain communication domain (AC-coupled) | `N/A (Differential AC-Coupled)` |

---

## 4. Operational Contracts & Lifecycle

### INITIALIZATION
- **Preconditions:**
  - Cell stack voltage BAT between 16V and 80V.
- **Guarantees:**
  - Internal LDOs (AVDD, DVDD, CVDD) stable; TSREF reference stable within 10ms.

### STEADY_STATE
- **Guarantees:**
  - Synchronous cell voltage ADC acquisition with <1mV accuracy across all 16 cells.
  - 8-channel GPIO temperature monitoring active.
  - Isolated differential daisy chain communication active at up to 1 Mbps.
  - Controlled passive cell balancing via external 22-ohm resistors.

### FAULT
- **Safe State Fallback:**
  - Asserts NFAULT low on cell overvoltage, undervoltage, or overtemperature.
  - Disables passive balancing FETs immediately upon fault condition.
