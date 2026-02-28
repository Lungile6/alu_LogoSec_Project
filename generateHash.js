import fs from "node:fs";
import crypto from "node:crypto";

const fileBuffer = fs.readFileSync('alu-logo.png'); 
const hashSum = crypto.createHash('sha256');
hashSum.update(fileBuffer);

const hex = hashSum.digest('hex');

console.log(`SHA-256 Hash: 0x${hex}`);