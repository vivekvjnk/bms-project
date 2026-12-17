# Module Boundary: communication-bridge

> **System:** VHL Compiled Contract  
> **Document Version:** 1.0.0  
> **Primary Component(s):** BQ79600-Q1 Automotive SPI/UART Communication Bridge  

---

## 1. Identity

| Field | Value |
|:---|:---|
| **Module Name** | `communication-bridge` |
| **Role / Description** | Translates standard UART/SPI logic signals from the Microcontroller into isolated differential daisy-chain communication signals for BQ79616 battery monitors, providing galvanic isolation and host wakeup capabilities. |
| **Primary Component(s)** | BQ79600-Q1 Automotive SPI/UART Communication Bridge |

---

## 2. Port Definitions & Electrical Envelope

| Port ID | Name | Direction | Nature | Domain Ref | Voltage Envelope | Current Rating | Description |
|:---|:---|:---|:---|:---|:---|:---|:---|
| **P1.1** | `COMHP/N` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `HV_DAISY_CHAIN` | -2.5V - 2.5V | 25 mA max | High-side isolated differential daisy chain interface (COMHP/COMHN to battery monitor stack). |
| **P1.2** | `COMLP/N` | BIDIRECTIONAL | DIFF_COMM_DAISY_CHAIN | `HV_DAISY_CHAIN` | -2.5V - 2.5V | 25 mA max | Low-side isolated differential daisy chain interface (COMLP/COMLN for reverse ring architecture). |
| **P1.3** | `CVDD` | OUTPUT | POWER | `HV_DAISY_CHAIN` | 5.0V nom (4.75V - 5.25V) | 30 mA max | Dedicated 5V regulated output for isolated daisy chain communication transceiver circuits. |
| **P2.1** | `BAT` | INPUT | POWER | `LV_CHASSIS` | 12.0V nom (4.75V - 40.0V) | 50 mA max | Main DC supply input derived from low-voltage power supply (nominal 12V aux rail). |
| **P2.2** | `VIO` | INPUT | POWER | `LV_CHASSIS` | 3.3V nom (1.71V - 5.5V) | 10 mA max | Digital IO power supply for host SPI/UART interface (nominal 3.3V / 5V rail). |
| **P2.3** | `GND` | PASSIVE | GROUND | `LV_CHASSIS` | N/A | TBD | Low-voltage system digital ground reference. |
| **P2.4** | `SCLK` | INPUT | CLOCK_SYNC | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | TBD | SPI clock input from microcontroller (up to 12 MHz). |
| **P2.5** | `nCS` | INPUT | DIGITAL_DISCRETE | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | TBD | Active-low SPI chip select / interface mode select input from MCU. |
| **P2.6** | `RX/MOSI` | INPUT | BUS_SERIAL | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | TBD | UART receiver input or SPI Master-Out-Slave-In (MOSI) data line from MCU. |
| **P2.7** | `TX/MISO` | OUTPUT | BUS_SERIAL | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | 5 mA max | UART transmitter output or SPI Master-In-Slave-Out (MISO) data line to MCU. |
| **P2.8** | `SPI_RDY` | BIDIRECTIONAL | DIGITAL_DISCRETE | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | 5 mA max | Hardware interface mode selection input during power-up / SPI Ready status output to host. |
| **P2.9** | `NFAULT` | OUTPUT | DIGITAL_DISCRETE | `LV_CHASSIS` | 3.3V nom (0.0V - 3.6V) | 10 mA max | Active-low open-drain fault indicator output to MCU interrupt line. |
| **P2.10** | `INH` | OUTPUT | DIGITAL_DISCRETE | `LV_CHASSIS` | 12.0V nom (0.0V - 40.0V) | 10 mA max | High-voltage open-drain inhibit/enable output to control PMIC/regulator system wakeup. |
| **P2.11** | `DVDD` | OUTPUT | POWER | `LV_CHASSIS` | 1.8V nom (1.68V - 1.98V) | 10 mA max | Internal 1.8V regulated digital core supply bypass output. |

---

## 3. Ground Domains & Isolation References

| Domain ID | Description | 0V Reference Port |
|:---|:---|:---|
| `LV_CHASSIS` | Low-voltage cold side logic ground | `P2.3` |
| `HV_DAISY_CHAIN` | High-voltage isolated daisy chain communication domain | `ISOLATED_DIFF` |

---

## 4. Operational Contracts & Lifecycle

### INITIALIZATION
- **Preconditions:**
  - BAT supply voltage stable within 4.75V - 40V.
  - VIO logic supply stable within 1.71V - 5.5V prior to driving digital IO.
- **Guarantees:**
  - Internal CVDD (5V) and DVDD (1.8V) LDOs reach regulation within 3.5ms.
  - Asserts SPI_RDY indicating device ready for host MCU communication.

### STEADY_STATE
- **Guarantees:**
  - Bidirectional protocol translation between MCU SPI/UART and isolated differential daisy chain.
  - Differential communication bandwidth up to 1 Mbps on COMH/COML.
  - Maintains 400V galvanic isolation barrier across daisy chain transformers.

### FAULT
- **Guarantees:**
  - Asserts NFAULT low upon daisy chain communication loss, frame error, or IC thermal trip.
- **Safe State Fallback:**
  - Asserts INH wake-up signal to PMIC if unmasked ring fault detected in low-power mode.
  - Drives SPI_RDY low during internal reset or power-on cycle.

---

## 5. Open Items

- [ ] Verify differential impedance matching and termination network on COMHP/N and COMLP/N for target cable harness.
- [ ] Validate MCU SPI baud rate timing margins up to 12 MHz under worst-case cable capacitance.
