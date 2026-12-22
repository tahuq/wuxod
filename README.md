# rowuz

Time zone data inspector CLI: rowuz shows what the zone files on a machine actually say, and where two machines would disagree.

## The situation

Governments change clock rules, sometimes with a few weeks of notice. Operating systems, language runtimes and databases each ship their own copy of the rules and update on their own schedule. A booking made for 09:00 local can be stored correctly by one service and shown as 08:00 by another, and both believe they are right.

## Commands

```sh
rowuz version
```

```
/usr/share/zoneinfo      2025b
python tzdata package    2024a     older
jvm tzdb.dat             2025b
postgres bundled         2023c     older
```

```sh
rowuz transitions America/Asuncion --from 2023 --to 2027
rowuz diff /usr/share/zoneinfo ./container-rootfs/usr/share/zoneinfo
```

The diff lists only zones whose future offsets differ, with the first local moment where the two part ways. Renames and link changes that do not alter any clock reading are hidden unless you ask with `--aliases`.

## Installing

Grab the single Go binary, or `go install` from a local checkout. It reads TZif files directly and carries no rule data of its own, on purpose: a diagnostic that brought its own opinion would be one more version to argue with.

## Auditing stored appointments

Given a CSV with columns for local time, zone and the UTC instant you computed when saving it:

```sh
rowuz audit bookings.csv
```

Each row whose instant no longer matches current rules is printed with both values. Run this after updating tzdata, before customers notice.

The better long term design is to store the wall clock time and the zone name for future events and derive the instant when needed. rowuz's audit is for systems that did not.

## Odd local times

```sh
rowuz resolve "02:30 on last Sunday of March" Europe/Lisbon
```

A time inside a spring gap does not exist, and one inside an autumn overlap happens twice. The command says which case applies and shows the candidates, instead of picking one the way most libraries quietly do.

## Options

`--json` for programs, `--posix` to print the footer rule that governs years past the last listed transition, and `--root DIR` to treat a mounted image as the system under inspection.

## Caveats

Abbreviations such as IST or CST are printed as the files record them and should not be parsed back, since several regions share them. Dates before 1970 are included for completeness, yet the source database itself warns that much of that history is approximate. On Windows there is no system zoneinfo directory, so you must point `--root` at a copy.

## Containers and runtimes

Slim base images often omit tzdata altogether, in which case many libraries fall back to UTC without raising anything. `rowuz version` prints `absent` for that source and exits 3, so a build step can refuse the image. Java is a separate trap, because the virtual machine keeps its own compiled database and ignores operating system updates until the runtime itself is upgraded. Databases vary: some can be configured to read the system files, and doing so removes one moving part.

## Exit status

0 when every source agrees, 1 when any pair differs in a future offset, 3 when a source is missing.
