---
title: "Headless OWASP ZAP Scan Pipeline"
description: "Experiment: a reproducible headless DAST pipeline using OWASP ZAP 2.17.1, with spider + active scan and HTML/JSON export."
category: "security"
objective: "Build a reproducible headless web-vulnerability scan that runs without a GUI and exports findings as HTML + JSON."
method: "Run ZAP 2.17.1 headless (-Djava.awt.headless=true) via a Python driver (urllib). Configure spider + active scan within scope, then export results."
stack:
  - Python
  - OWASP ZAP 2.17.1
  - urllib
status: "complete"
pubDatetime: "2026-11-30T16:00:00Z"
findings:
  - "Headless mode works with -Djava.awt.headless=true; no display is required."
  - "Spider + active scan within scope, with HTML + JSON export, gives a reproducible artifact."
caveats:
  - "This is defensive testing on authorized targets only; no third-party system was tested without authorization."
  - "Scan depth/parameters must be set deliberately to avoid over- or under-scanning."
---

## Objective

Create a reproducible, headless DAST pipeline so a security scan can run in CI
or a local loop without a GUI, and emit a stable report.

## Method

- ZAP 2.17.1 launched headless: `-Djava.awt.headless=true`.
- A Python driver (`zap_deep_scan.py`) uses `urllib` to drive ZAP:
  send-request + follow-redirects, then spider + active scan constrained to
  scope.
- Results exported as both HTML and JSON for human + machine consumption.

## Findings

- Headless execution is reliable with the AWT flag.
- The within-scope spider + active scan plus dual export is the reusable core.

## Caveats

- **Authorized, controlled, reversible targets only.** No third-party system
  was scanned without explicit authorization and a defined scope.
- Scope and active-scan parameters are deliberate choices; changing them
  changes coverage and risk.
