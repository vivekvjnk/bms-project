#!/usr/bin/env node
/**
 * circuit_json_to_spice.js
 *
 * Converts a Circuit JSON artifact into an ngspice-compatible SPICE netlist
 * using the official circuit-json-to-spice library.
 */

import fs from "node:fs";
import path from "node:path";

let spiceLib;
const candidates = [
  "circuit-json-to-spice",
  "/opt/homebrew/lib/node_modules/circuit-json-to-spice/dist/index.js",
  "/usr/local/lib/node_modules/circuit-json-to-spice/dist/index.js"
];

for (const cand of candidates) {
  try {
    spiceLib = await import(cand);
    if (spiceLib && (spiceLib.circuitJsonToSpice || spiceLib.default)) break;
  } catch (e) {}
}

if (!spiceLib) {
  console.error("[-] Error: Could not resolve 'circuit-json-to-spice' package.");
  process.exit(1);
}

const circuitJsonToSpice = spiceLib.circuitJsonToSpice || spiceLib.default?.circuitJsonToSpice;
const convertSpiceNetlistToString = spiceLib.convertSpiceNetlistToString || spiceLib.default?.convertSpiceNetlistToString;

function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.error("Usage: node circuit_json_to_spice.js <circuit_json_path> [output_spice_path]");
    process.exit(1);
  }

  const inputPath = path.resolve(args[0]);
  if (!fs.existsSync(inputPath)) {
    console.error(`[-] Error: File not found: ${inputPath}`);
    process.exit(1);
  }

  try {
    const raw = fs.readFileSync(inputPath, "utf-8");
    const circuitJson = JSON.parse(raw);

    const netlistObj = circuitJsonToSpice(circuitJson);
    const spiceString = convertSpiceNetlistToString(netlistObj);

    if (args.length >= 2) {
      const outputPath = path.resolve(args[1]);
      fs.mkdirSync(path.dirname(outputPath), { recursive: true });
      fs.writeFileSync(outputPath, spiceString, "utf-8");
      console.log(`[✓] SPICE netlist written to: ${outputPath} (${spiceString.split("\n").length} lines)`);
    } else {
      console.log(spiceString);
    }
  } catch (err) {
    console.error(`[-] Error converting Circuit JSON to SPICE: ${err.message}`);
    process.exit(1);
  }
}

main();
