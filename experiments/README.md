# BMS Power Circuit Autorouting Experiments

This directory contains systematic, empirically validated experimental datasets, raw build artifacts, and theoretical analyses investigating the behavior of the `tscircuit` autorouting pipeline (`@tscircuit/capacity-autorouter`) on `assemblies/power-circuit/power-circuit.tsx`.

---

## Directory Index

### 1. [`autorouter_reproducibility/`](./autorouter_reproducibility/)
**Objective**: Empirically evaluate the reproducibility and determinism of the un-cached autorouting algorithm.
- **Iterations Captured**: 5 independent runs (`iteration_1` through `iteration_5`), each with cache explicitly cleared.
- **Key Findings**:
  - **100.0% Topological Determinism**: In all runs, all 57 assembly netlist connections routed with 0 autorouter failures.
  - **98.6% to 100.0% Geometric Reproducibility**: Across fresh runs, 424 to 430 out of 430 traces and 685 to 688 out of 688 vias were mathematically identical in $(x, y)$ coordinates. `iteration_3` vs `iteration_5` exhibited an exact bit-level 100.0% match.
  - Minor ~1.4% micro-routing variance is explained by multi-threaded tie-breaking in `runThreadedSolver`.
- **Raw Data Preserved**: `build.log`, `circuit.json`, and `errors.json` for every iteration.

---

### 2. [`coordinate_perturbation/`](./coordinate_perturbation/)
**Objective**: Quantify layout sensitivity when perturbing manual waypoints in TSX code (`pcbPath`).
- **Permutation Grid**: 12 iterations testing $\Delta \in \{0.1, 0.2, 0.3\}\text{ mm}$ across both Cartesian directions on both axes ($3 \times 2 \times 2 = 12$ runs) around baseline $(x_0, y_0) = (-9.0, -19.0)\text{ mm}$ at line 102 of `modules/current-sensing/current-sensing.tsx`.
- **Key Findings**:
  - **5 Successes vs. 7 Catastrophic Failures**: Shifting coordinates by as little as $0.1\text{ mm}$ caused runtimes to fluctuate wildly between $10.2\text{s}$ and $510.6\text{s}$ and DRC error counts to swing between 19 and 158.
  - **Best Layout**: `iteration_12_dx-0.3_dy-0.3` ($x=-9.3, y=-19.3$) reached the lowest DRC error count in the design's history (**19 errors**).
- **Raw Data Preserved**: `build.log`, `circuit.json`, and `errors.json` across all 12 iterations.

---

### 3. [`route_hints_experiments/`](./route_hints_experiments/)
**Objective**: Deploy and evaluate `pcbRouteHints` as the soft, autorouter-friendly alternative to `pcbPath`.
- **Iterations Captured**:
  - `iteration_01_deploy_pcbRouteHints`: Deployed waypoint hint `{ x: -11.0, y: -21.0 }`.
  - `iteration_02_hints_perturbed`: Deployed `{ x: -9.1, y: -18.9 }` (the exact coordinate that crashed `pcbPath` with immutable conflict).
  - `iteration_03_no_hints_native`: Native unconstrained routing.
- **Key Findings**:
  - `pcbRouteHints` successfully eliminated all 19 dangling endpoint, port resolution, and missing-via errors from `R3_U3_IN_P`.
  - Because `pcbRouteHints` passes objectives to `MultilayerIjump` with `isFixed: false`, the autorouter automatically synthesizes legal layer-transition vias between bottom and top layers and avoids chaotic corridor lockups, completing in **~65–72s** with **0 autorouter errors**.

---

### 4. [`ALGORITHMIC_ANALYSIS_AND_FINDINGS.md`](./coordinate_perturbation/ALGORITHMIC_ANALYSIS_AND_FINDINGS.md)
**Objective**: Comprehensive algorithmic and mathematical analysis explaining why manual targeted edits using `pcbPath` fail and induce chaotic responses.
- **Topics Covered**:
  - **Definition of "Node"**:
    1. **Capacity Mesh Node (`cmn_...`)**: Hierarchical 2D spatial bounding volume with routing capacity and terminal ownership (`_containsTarget`).
    2. **Trace Graph Node**: Vertex in force-directed relaxation with spring stiffness and electrostatic charge (`nJ`).
  - **The Chaos Mechanism**: Global simultaneous hypergraph embedding with non-linear spring relaxation (`highDensityForceImproveSolver`) vs. sequential maze routing.
  - **Corridor Pinching & Regional Fallback Traps**: Why moving an immutable barrier (`isFixed: true`) triggers unresolvable solver conflicts (`Pipeline9 promoted regional fallback could not resolve immutable fixed route conflict(s)`).
  - **Root Cause of Residual DRC Errors**: Why none of the 12 perturbations achieved 0 DRC errors (the manual `pcbPath` trace itself cuts across 14 SMD pads and lacks layer-transition vias, and the autorouter never bends or fixes manual traces).
  - **Engineering Recommendations**: Strict avoidance of hard `pcbPath` in congested regions; adoption of soft `pcbRouteHints` or full native autorouting.
