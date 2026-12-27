#!/usr/bin/env python3
import os
import sys
import re
import json
import shutil
import subprocess
import time

BASE_DIR = "/Users/vivek/Virtual_Labs/workspace/bms-project/root"
EXP_DIR = os.path.join(BASE_DIR, "experiments/coordinate_perturbation")
CS_FILE = os.path.join(BASE_DIR, "modules/current-sensing/current-sensing.tsx")
DIST_DIR = os.path.join(BASE_DIR, "dist/assemblies/power-circuit/power-circuit")
CACHE_DIR = os.path.join(BASE_DIR, ".tscircuit/cache")

BASE_X = -9.0
BASE_Y = -19.0

# 3 deltas * 2 x-directions * 2 y-directions = 12 experiments
EXPERIMENTS = []
idx = 1
for delta in [0.1, 0.2, 0.3]:
    for sx in [+1, -1]:
        for sy in [+1, -1]:
            x_val = round(BASE_X + sx * delta, 2)
            y_val = round(BASE_Y + sy * delta, 2)
            sx_str = f"+{delta}" if sx > 0 else f"-{delta}"
            sy_str = f"+{delta}" if sy > 0 else f"-{delta}"
            name = f"iteration_{idx:02d}_dx{sx_str}_dy{sy_str}"
            EXPERIMENTS.append({
                "idx": idx,
                "name": name,
                "delta": delta,
                "sx": sx,
                "sy": sy,
                "x": x_val,
                "y": y_val,
            })
            idx += 1

def update_tsx(x, y):
    with open(CS_FILE, "r") as f:
        content = f.read()
    # Replace { x: ..., y: ... } inside pcbPath of R3_U3_IN_P
    new_content = re.sub(
        r'pcbPath=\{[\[\s]*"\.R3\.pin2",\s*\{\s*x:\s*[-0-9\.]+,\s*y:\s*[-0-9\.]+\s*\},\s*"\.U3\.pin3",[\s\]]*\}',
        f'pcbPath={{[\n        ".R3.pin2",\n        {{ x: {x}, y: {y} }},\n        ".U3.pin3",\n      ]}}',
        content
    )
    with open(CS_FILE, "w") as f:
        f.write(new_content)

def clear_cache():
    if os.path.exists(CACHE_DIR):
        for item in os.listdir(CACHE_DIR):
            item_path = os.path.join(CACHE_DIR, item)
            try:
                if os.path.isfile(item_path) or os.path.islink(item_path):
                    os.unlink(item_path)
                elif os.path.isdir(item_path):
                    shutil.rmtree(item_path)
            except Exception as e:
                pass

if __name__ == "__main__":
    print(f"Total experiments planned: {len(EXPERIMENTS)}", flush=True)
    for exp in EXPERIMENTS:
        print(f"  {exp['name']}: target x={exp['x']}, y={exp['y']}", flush=True)

    # Run experiments starting from argument if provided
    start_idx = int(sys.argv[1]) if len(sys.argv) > 1 else 1
    end_idx = int(sys.argv[2]) if len(sys.argv) > 2 else len(EXPERIMENTS)

    for exp in EXPERIMENTS:
        if exp["idx"] < start_idx or exp["idx"] > end_idx:
            continue
        iter_folder = os.path.join(EXP_DIR, exp["name"])
        os.makedirs(iter_folder, exist_ok=True)
        
        print(f"\n=======================================================", flush=True)
        print(f"[{exp['idx']}/12] Starting {exp['name']}: (x={exp['x']}, y={exp['y']})", flush=True)
        print(f"=======================================================", flush=True)
        
        update_tsx(exp["x"], exp["y"])
        clear_cache()
        
        log_file = os.path.join(iter_folder, "build.log")
        start_time = time.time()
        
        cmd = "npx tsci build assemblies/power-circuit/power-circuit.tsx"
        with open(log_file, "w") as out_f:
            p = subprocess.Popen(cmd, shell=True, cwd=BASE_DIR, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True)
            for line in p.stdout:
                out_f.write(line)
                out_f.flush()
                if "Autorouting" in line or "phase 1/1" in line or "error(s)" in line or "Build complete" in line or "Build exiting" in line:
                    print(f"  [log] {line.strip()}", flush=True)
            p.wait()
        
        wall_time = time.time() - start_time
        print(f"  Finished in {wall_time:.1f}s with exit code {p.returncode}", flush=True)
        
        # Copy artifacts
        src_cjson = os.path.join(DIST_DIR, "circuit.json")
        if os.path.exists(src_cjson):
            shutil.copy(src_cjson, os.path.join(iter_folder, "circuit.json"))
        src_errors = os.path.join(DIST_DIR, "errors.json")
        if os.path.exists(src_errors):
            shutil.copy(src_errors, os.path.join(iter_folder, "errors.json"))

    print("\nAll planned experiments in this run completed!", flush=True)
