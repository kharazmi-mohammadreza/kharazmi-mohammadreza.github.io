---
title: "RAG Grounding for a University Helpdesk"
description: "Experiment design: ground helpdesk answers in source documents so the bot cites references instead of inventing regulations."
category: "rag"
objective: "Design a retrieval-augmented pipeline where every answer must cite a source document, with no invented policy or regulation."
method: "Chunk source regulations, embed them, retrieve top-k at query time, and constrain the model to answer only from retrieved context. Fail-open to 'I don't know' when confidence is low."
stack:
  - Python
  - Vector store
  - LLM
status: "in-progress"
pubDatetime: "2026-12-05T10:00:00Z"
findings:
  - "Constraining generation to retrieved context materially reduces fabricated answers."
  - "A fail-open rule (say 'not in my sources') is essential for trust."
caveats:
  - "This is a design + early experiment, not a deployed production system."
  - "No accuracy figure is published; retrieval quality must be measured against a labeled set before claiming a number."
---

## Objective

Ground helpdesk answers in real source documents so the system cites references
rather than inventing regulations or policies.

## Method

1. Ingest authoritative source documents and split them into retrieval
   chunks.
2. Embed the chunks; retrieve top-k for each query.
3. Prompt the model to answer **only** from retrieved context, with a
   fail-open rule: if the context doesn't cover the question, it says so
   instead of guessing.
4. Attach the source reference to each grounded answer.

## Status

In progress. The core loop is designed; the next step is a labeled
question→document set to measure retrieval and grounding accuracy before any
quality figure is reported.

## Caveats

- Not a production deployment.
- No accuracy numbers are published; the labeled-evaluation step is required
  first.
