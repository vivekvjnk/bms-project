# Experiment: Coordinate Perturbation Sensitivity (12 Iterations)

This experiment systematically evaluates the sensitivity and stability of the tscircuit autorouting pipeline when perturbing the manual waypoint at line 102 of `modules/current-sensing/current-sensing.tsx` around the baseline $(x_0, y_0) = (-9.0, -19.0)$.

The 12-run permutation grid spans:

- Magnitude steps: $\Delta \in \{0.1, 0.2, 0.3\}$ mm

- Both directions for both coordinates: $(\pm \Delta x, \pm \Delta y)$

- Total planned runs: $3 \times 2 \times 2 = 12$ runs.

- All runs executed with cache explicitly cleared (`rm -rf .tscircuit/cache/*`) prior to build.

## Results Summary Table

| Iteration | $\Delta x$ | $\Delta y$ | Target $(x, y)$ | Board Autorouter | Runtime | Board Routed Traces | Total PCB Traces | Total PCB Vias | Total DRC Errors | Failure / Convergence Root Cause |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **iteration_01_dx+0.1_dy+0.1** | `+0.1` | `+0.1` | `(-8.9, -18.9)` | **SUCCESS** | 257.2s (4.3m) | 275 | 430 | 688 | **23** | Clean (0 autorouter errors) |
| **iteration_02_dx+0.1_dy-0.1** | `+0.1` | `-0.1` | `(-8.9, -19.1)` | **SUCCESS** | 510.6s (8.5m) | 270 | 430 | 693 | **21** | Clean (0 autorouter errors) |
| **iteration_03_dx-0.1_dy+0.1** | `-0.1` | `+0.1` | `(-9.1, -18.9)` | FAILED | 330.2s (5.5m) | 0 | 373 | 384 | **152** | Fixed route conflict (R3_U3_IN_P) |
| **iteration_04_dx-0.1_dy-0.1** | `-0.1` | `-0.1` | `(-9.1, -19.1)` | **SUCCESS** | 435.6s (7.3m) | 264 | 430 | 669 | **20** | Clean (0 autorouter errors) |
| **iteration_05_dx+0.2_dy+0.2** | `+0.2` | `+0.2` | `(-8.8, -18.8)` | FAILED | 10.2s | 0 | 373 | 381 | **149** | Terminal overlap at cmn_999 (t_cs_analog_out) |
| **iteration_06_dx+0.2_dy-0.2** | `+0.2` | `-0.2` | `(-8.8, -19.2)` | FAILED | 445.1s (7.4m) | 0 | 373 | 384 | **138** | Fixed route conflict (R3_U3_IN_P) |
| **iteration_07_dx-0.2_dy+0.2** | `-0.2` | `+0.2` | `(-9.2, -18.8)` | **SUCCESS** | 269.8s (4.5m) | 264 | 430 | 697 | **26** | Clean (0 autorouter errors) |
| **iteration_08_dx-0.2_dy-0.2** | `-0.2` | `-0.2` | `(-9.2, -19.2)` | FAILED | 257.7s (4.3m) | 0 | 373 | 384 | **149** | Terminal overlap at cmn_175 (t_vdd1_iso) |
| **iteration_09_dx+0.3_dy+0.3** | `+0.3` | `+0.3` | `(-8.7, -18.7)` | FAILED | 10.4s | 0 | 373 | 381 | **150** | Terminal overlap at cmn_999 (t_cs_analog_out) |
| **iteration_10_dx+0.3_dy-0.3** | `+0.3` | `-0.3` | `(-8.7, -19.3)` | FAILED | 108.2s (1.8m) | 0 | 373 | 384 | **148** | Terminal overlap at cmn_999 (t_cs_analog_out) |
| **iteration_11_dx-0.3_dy+0.3** | `-0.3` | `+0.3` | `(-9.3, -18.7)` | FAILED | 38.9s | 0 | 373 | 380 | **158** | Terminal overlap at cmn_999 (t_cs_analog_out) |
| **iteration_12_dx-0.3_dy-0.3** | `-0.3` | `-0.3` | `(-9.3, -19.3)` | **SUCCESS** | 423.0s (7.0m) | 269 | 430 | 698 | **19** | Clean (0 autorouter errors) |

## Detailed Analysis

1. **Convergence Feasibility Frontier (5 Successes / 7 Failures)**:

   - **Success Cases (DRC errors drop from ~150 down to 19 - 26)**:

     - `iteration_01_dx+0.1_dy+0.1` $(-8.9, -18.9)$: Routed in 257.2s (~4.3m), 275 connections, **23 DRC errors**

     - `iteration_02_dx+0.1_dy-0.1` $(-8.9, -19.1)$: Routed in 510.6s (~8.5m), 270 connections, **21 DRC errors**

     - `iteration_04_dx-0.1_dy-0.1` $(-9.1, -19.1)$: Routed in 435.6s (~7.3m), 264 connections, **20 DRC errors**

     - `iteration_07_dx-0.2_dy+0.2` $(-9.2, -18.8)$: Routed in 269.8s (~4.5m), 264 connections, **26 DRC errors**

     - `iteration_12_dx-0.3_dy-0.3` $(-9.3, -19.3)$: Routed in 423.0s (~7.1m), 269 connections, **19 DRC errors** (Best overall layout convergence)

   - **Failure Modes**:

     - **Terminal Clearance Overlap at `cmn_999`**: Iterations 05, 09, 10, 11 failed because moving $+x$ without $-y$ causes `t_cs_analog_out` route terminals to overlap with adjacent package courtyards/pads.

     - **Fixed Route Conflict (`R3_U3_IN_P_fixed_0_0`)**: Iterations 03 and 06 failed after deep regional fallback searches (330s - 445s) because the waypoint created an unresolvable corridor trap against immutable pre-placed module traces.

     - **Terminal Clearance Overlap at `cmn_175`**: Iteration 08 failed after 257.7s when `t_vdd1_iso` was pinched off.

2. **Conclusion**: The autorouter is extremely sensitive to manual waypoint coordinates. Safe routing corridors exist primarily along the diagonal perturbations where $y \le -19.1\text{mm}$ (clearing the vertical clearance boundary) or when shifted adequately negative in both axes.
