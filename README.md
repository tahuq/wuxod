# wuxod

wuxod exists because nil check on UUIDs and IDs kept going wrong in our scripts.

Nil check checks for UUIDs and IDs (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## Quick start

```sh
npx wuxod sample.uuid
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--json", "sample.uuid"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

UUID version 7 is time-ordered, version 4 is random. That alone justifies a check. Add the fact that some systems store UUIDs with braces or without hyphens.

## Setup

```sh
npm install github:tahuq/wuxod
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Uppercase and lowercase hex forms denote the same UUID.
- Byte order of UUIDs differs in some Microsoft formats.
- The nil UUID (all zeros) often slips through validation.

## Command-line options

| Option | Effect |
|---|---|
| `--json` | emit a JSON array of findings |
| `--no-output` | only the exit status matters |
| `--apply` | write fixes to a new file |
| `--stop` | halt after the first failing check |

## Not supported

No automatic repair of broken identifiers; they are listed instead.

## Common questions

**Why not a full framework?**
This is meant to be dropped into a script without adding a dependency tree.

**Does it touch the original UUIDs and IDs?**
Never. Fixes, if requested, go to a new file.

**Same input, same output?**
Yes, byte for byte.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Open an issue with the smallest identifier that shows the problem.

## Reference

UUID version 7 is time-ordered, version 4 is random. Some systems store UUIDs with braces or without hyphens. Uppercase and lowercase hex forms denote the same UUID. Byte order of UUIDs differs in some Microsoft formats. The nil UUID (all zeros) often slips through validation. ULIDs use Crockford base32 and sort lexically by time.

## Example run

```
[FIXABLE] wuxod identifier=1 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] wuxod identifier=2 some systems store UUIDs with braces or without hyphens
[FIXABLE] wuxod identifier=3 uppercase and lowercase hex forms denote the same UUID
[FIXABLE] wuxod identifier=4 byte order of UUIDs differs in some Microsoft formats
[FIXABLE] wuxod identifier=5 the nil UUID (all zeros) often slips through validation
[WARN] wuxod identifier=6 ULIDs use Crockford base32 and sort lexically by time
[WARN] wuxod identifier=7 UUID version 7 is time-ordered, version 4 is random
[FIXABLE] wuxod identifier=8 some systems store UUIDs with braces or without hyphens
[WARN] wuxod identifier=9 uppercase and lowercase hex forms denote the same UUID
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Unclear input is flagged rather than interpreted. Fails closed; options open it up. Everything is a command-line option.

## Releases

- No release yet.
