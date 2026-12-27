# Experiment: Deploying and Analyzing `pcbRouteHints`

## 1. Objective
Following the conclusion that `pcbPath` is unsuitable for layout tuning because it introduces rigid immutable obstacles (`isFixed: true`), this experiment deploys the soft alternative provided by `tscircuit`: **`pcbRouteHints`**.

We deployed `pcbRouteHints` on trace `R3_U3_IN_P` in `modules/current-sensing/current-sensing.tsx` and evaluated its behavior across three iterations:
1. **`iteration_01_deploy_pcbRouteHints`**: Deployed `pcbRouteHints={[{ x: -11.0, y: -21.0 }]}`.
2. **`iteration_02_hints_perturbed`**: Set `pcbRouteHints={[{ x: -9.1, y: -18.9 }]}`—the exact coordinate that previously caused a catastrophic 330s lockup (`Pipeline9 promoted regional fallback could not resolve immutable fixed route conflict`) under `pcbPath`.
3. **`iteration_03_no_hints_native`**: Removed all manual hints and paths to observe native unconstrained routing.

---

## 2. Experimental Results Summary

| Iteration | Mechanism | Parameters | Board Autorouter Status | Runtime | Autorouted Traces | Autorouter Errors | Residual `R3_U3_IN_P` Dangling/Port Errors |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Previous `pcbPath`** (Iter 03) | Hard fixed path (`isFixed: true`) | `pcbPath={[ {x: -9.1, y: -18.9} ]}` | **FAILED** (Lockup) | 330.2s | 0 | 1 | **19 errors** (Shorts, missing via, unresolved selectors) |
| **`iteration_01`** | Soft Route Hint (`isFixed: false`) | `pcbRouteHints={[ {x: -11.0, y: -21.0} ]}` | **SUCCESS** | **71.9s** | **257** | **0** | **0 errors** (Clean layer transition via generated) |
| **`iteration_02`** | Soft Route Hint (`isFixed: false`) | `pcbRouteHints={[ {x: -9.1, y: -18.9} ]}` | **SUCCESS** | **65.6s** | **258** | **0** | **0 errors** (Clean layer transition via generated) |
| **`iteration_03`** | Native Unconstrained Router | None (Fully automatic) | **SUCCESS** | **68.1s** | **258** | **0** | **0 errors** (Clean layer transition via generated) |

---

## 3. Algorithmic Comparison: Under the Hood

### How `pcbPath` Works:
1. In `@tscircuit/core`, `pcbPath` directly draws a static polyline between coordinates on the trace's default layer (`bottom`).
2. It does not validate component pad layers: because `R3.pin2` is on `bottom` and `U3.pin3` is on `top`, it leaves the top endpoint completely unconnected, throwing `pcb_port_not_connected_error` and `dangling endpoint`.
3. It registers the route in `@tscircuit/capacity-autorouter` as:
   ```javascript
   t.isFixed = true;
   for (const e of t.nodes) e.fixed = true;
   ```
4. The line acts as an infinite-mass obstacle cutting through SMD pads and traces. If any other net's escape path is pinched, the regional fallback solver aborts with:
   `Pipeline9 promoted regional fallback could not resolve immutable fixed route conflict(s)`.

### How `pcbRouteHints` Works:
1. In `@tscircuit/core` (lines 7705–7805), `pcbRouteHints` constructs an ordered routing objective:
   ```javascript
   orderedRouteObjectives = [
     portToObjective(ports[0]), // R3.pin2 (bottom layer)
     ...pcbRouteHints,          // Hint waypoint {x: -11.0, y: -21.0}
     portToObjective(ports[1])  // U3.pin3 (top layer)
   ];
   ```
2. The objectives are evaluated by `MultilayerIjump` with full board obstacle awareness (`getObstaclesFromCircuitJson`).
3. `MultilayerIjump` detects that `ports[0]` is on `bottom` and `ports[1]` is on `top`, automatically synthesizing a legal layer-transition via (placed at `(-6.47mm, -22.07mm)`) with clean 45-degree chamfers.
4. The generated route is registered with `isFixed: false`. The subsequent `AutoroutingPipelineSolver9` relaxation engine treats it as compliant copper that can be nudged during iterative DRC repair.
5. In `iteration_02`, when given the exact coordinate `(-9.1, -18.9)` that crashed `pcbPath`, `pcbRouteHints` solved cleanly in **65.6s with 0 autorouter failures** because the solver was free to flex the trace around obstacles rather than treating it as an immutable barrier.

---

## 4. Conclusion
- **`pcbRouteHints` completely eliminates the 19 residual selector/via/dangling-endpoint errors** inherent to `pcbPath`.
- **`pcbRouteHints` is robust against small perturbations**: It guides topological intent while delegating obstacle avoidance and layer-transition via synthesis to the solver, avoiding the chaotic lockups of `pcbPath`.
