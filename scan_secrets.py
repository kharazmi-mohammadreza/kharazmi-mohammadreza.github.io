#!/usr/bin/env python3
"""Secret & credential scanner for XWORAZMI-Portfolio repo.
Detects: API keys, tokens, passwords, JWTs, AWS keys, GitHub PATs,
SSH keys, private keys, and common env var patterns.
Usage: python3 scan_secrets.py [--repo <path>] [--output FILE]
"""
import os
import re
import sys
from pathlib import Path
import json

# Patterns (case-insensitive)
PATTERNS = [
    # Environment variables containing secrets
    (re.compile(r'[A-Za-z_]+=([A-Za-z0-9_\-]{16,})', re.IGNORECASE),
     "Environment variable assignment"),
    # Raw secrets in config files
    (re.compile(r'(?:api[_-]?key|apikey|secret|password|passwd|pwd|token|access[_-]?token|private[_-]?key)\s*=\s*["\']?[^\s"\'`]+["\']?'),
     "Raw secret value"),
    # GitHub PATs
    (re.compile(r'ghp_[A-Za-z0-9]{36}|gho_[A-Za-z0-9]{36}', re.IGNORECASE),
     "GitHub Personal Access Token"),
    # AWS keys
    (re.compile(r'AKIA[0-9A-Z]{16}'),
     "AWS access key ID"),
    (re.compile(r'BAC[name]_[A-Za-z0-9]{20,}'),
     "AWS secret access key"),
    # SSH host keys / private keys
    (re.compile(r'-----BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY-----\s+'), "Private key block"),
    # JWTs
    (re.compile(r'eyJ[A-ZaZ0-9_-]*\.eyJ[A-ZaZ0-9_-]*\b'),
     "JWT token"),
]

def scan_file(filepath):
    findings = []
    if not filepath or not os.path.isfile(filepath):
        return findings
    try:
        with open(filepath, 'r', errors='ignore') as f:
            content = f.read()
    except Exception as e:
        return [{"file": str(filepath), "error": str(e)}]
    
    for pat, desc in PATTERNS:
        for m in re.finditer(pat, content):
            # Extract the value
            start = max(m.start() - 10, 0)
            end = min(m.end(), len(content))
            val = content[start:end].strip()
            # Heuristic: skip obvious non-secret values like URLs/IPs
            if val.lower() in ('http://', 'https://', '/', '#'):
                continue
            findings.append({
                "file": str(filepath),
                "line": content[:m.start()].count('\n') + 1,
                "pattern": desc,
                "value_preview": val[:60],
                "full_match": val[:80]
            })
    return findings

def main():
    repo = sys.argv[1] if len(sys.argv) > 1 else "."
    output_path = None
    if "--output" in sys.argv:
        idx = sys.argv.index("--output")
        if idx + 1 < len(sys.argv):
            output_path = sys.argv[idx + 1]
    
    all_findings = []
    for root, dirs, files in os.walk(repo):
        for fname in files:
            fpath = os.path.join(root, fname)
            rel = os.path.relpath(fpath, repo)
            findings = scan_file(fpath)
            all_findings.extend(findings)
    
    # Deduplicate by file+line+desc
    seen = set()
    unique = []
    for f in all_findings:
        key = (f["file"], f["line"], f["pattern"])
        if key not in seen:
            seen.add(key)
            unique.append(f)
    
    report = {
        "repo": repo,
        "total_files_scanned": sum(1 for _ in os.walk(repo)),
        "findings_count": len(unique),
        "findings": unique,
    }
    
    out = Path(output_path) if output_path else None
    if out:
        out.write_text(str(report))
    else:
        print(json.dumps(report, indent=2))

if __name__ == "__main__":
    import json
    main()
