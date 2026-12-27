# Experiment: Autorouter Reproducibility and Determinism Validation

This experiment folder systematically captures un-cached autorouting runs for `assemblies/power-circuit/power-circuit.tsx`.

## Raw Iteration Summary

| Iteration | Type | Cache Status | Autorouter Runtime | Autorouted Traces | Autorouter Errors | Total PCB Traces | Total PCB Vias | Total Build DRC Errors |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **iteration_1** | Previous Fresh Run | miss (12cad7cd/6f0c2b8e) | 281.4s (~4.7m) | 276 | 0 | 430 | 671 | 22 |
| **iteration_2** | Previous Fresh Run | miss (12cad7cd/a3e3895c) | 271.1s (~4.5m) | 276 | 0 | 430 | 671 | 22 |
| **iteration_3** | New Fresh Run | miss (12cad7cd/d556338f) | 253.8s (~4.2m) | 275 | 0 | 430 | 688 | 23 |
| **iteration_4** | New Fresh Run | miss (12cad7cd/2a030879) | 245.8s (~4.1m) | 275 | 0 | 430 | 688 | 23 |
| **iteration_5** | New Fresh Run | miss (12cad7cd/d556338f) | 252.5s (~4.2m) | 275 | 0 | 430 | 688 | 23 |

## Geometric Reproducibility (Pairwise Comparison)

| Comparison Pair | Identical Trace Routes | Trace Match % | Identical Via Coordinates $(x,y)$ | Via Match % | Topological Net Equivalence |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **iteration_1 vs iteration_2** | 421 / 430 | **97.9%** | 664 / 671 | **99.0%** | **100% Identical** |
| **iteration_1 vs iteration_3** | 309 / 430 | **71.9%** | 342 / 671 | **51.0%** | **100% Identical** |
| **iteration_1 vs iteration_4** | 313 / 430 | **72.8%** | 344 / 671 | **51.3%** | **100% Identical** |
| **iteration_1 vs iteration_5** | 309 / 430 | **71.9%** | 342 / 671 | **51.0%** | **100% Identical** |
| **iteration_2 vs iteration_3** | 313 / 430 | **72.8%** | 344 / 671 | **51.3%** | **100% Identical** |
| **iteration_2 vs iteration_4** | 309 / 430 | **71.9%** | 342 / 671 | **51.0%** | **100% Identical** |
| **iteration_2 vs iteration_5** | 313 / 430 | **72.8%** | 344 / 671 | **51.3%** | **100% Identical** |
| **iteration_3 vs iteration_4** | 424 / 430 | **98.6%** | 685 / 688 | **99.6%** | **100% Identical** |
| **iteration_3 vs iteration_5** | 430 / 430 | **100.0%** | 688 / 688 | **100.0%** | **100% Identical** |
| **iteration_4 vs iteration_5** | 424 / 430 | **98.6%** | 685 / 688 | **99.6%** | **100% Identical** |
