// Nil check checks for UUIDs and IDs (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

export interface Finding {
  line: number;
  message: string;
}

const NIL_UUID = /^0{8}-?0{4}-?0{4}-?0{4}-?0{12}$/;

function load(path: string): string | undefined {
  try {
    return readFileSync(path === "-" ? 0 : path, "utf8");
  } catch {
    return undefined;
  }
}

export function check(text: string): Finding[] {
  const found: Finding[] = [];
  text.split(/\r?\n/).forEach((raw, idx) => {
    const id = raw.trim();
    if (id === "" || id.startsWith("#")) return;
    if (NIL_UUID.test(id)) found.push({ line: idx + 1, message: "nil UUID (all zero bits)" });
  });
  return found;
}

export function run(args: string[]): number {
  const path = args[0];
  if (path === undefined) {
    console.error("wuxod: no input file given");
    return 2;
  }
  const text = load(path);
  if (text === undefined) {
    console.error(`wuxod: cannot read ${path}`);
    return 2;
  }
  const found = check(text);
  for (const f of found) console.log(`${path}:${f.line}: ${f.message}`);
  return found.length === 0 ? 0 : 1;
}
