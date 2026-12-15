---
title: "University Smart Helpdesk Bot"
description: "A Telegram/Rubika chatbot that automates routine university administrative helpdesk workflows with AI-assisted answers."
featured: true
status: development
tags:
  - python
  - ai
  - aiogram
  - chatbot
  - automation
stack:
  - Python
  - aiogram 3
  - Rubika & Telegram
  - SQLite
  - AI-assisted answer generation
github: "https://github.com/kharazmi-mohammadreza/University-bale-bot"
pubDatetime: 2025-03-01T00:00:00Z
---

A chatbot built to take repetitive, well-defined administrative questions off a
university helpdesk's hands. It answers routine inquiries automatically and
routes genuinely complex cases to a human operator.

## Problem

University administrative helpdesks spend significant time answering the same
recurring questions — policies, procedures, forms, deadlines, and account
questions. This is a high-volume, low-complexity workload that is well suited
to automation, but answering it manually is repetitive and slow to respond to.

## Approach

The bot was developed as a set of workflow automation layers on top of a
chat-first interface (Rubika and Telegram), using Python and the `aiogram 3`
framework. The core idea: **route what can be answered automatically, and
escalate what needs a human.**

The technical components that were implemented:

- **Structured Q&A flows** — guided, multi-step questionnaires that collect
  the details an operator would normally need to ask by hand.
- **Conversation state** — per-user session tracking so a multi-step question
  can resume where the user left off.
- **Persistent storage** — a SQLite database for answers, sessions, and
  configuration, with an admin config layer that reads from environment
  defaults rather than hardcoded values.
- **AI-assisted answers** — generated responses are used where a fully
  templated answer would be too rigid; the AI output is framed as a
  *suggested* answer, not a verified policy decision.

## Why it matters

This project was the starting point for applying AI-assisted development to a
real operational problem rather than a toy example. The emphasis is on the
engineering discipline around automation: state management, graceful
escalation, and keeping configuration out of code.

## Verified results

- The questionnaire and routing logic is implemented and runs against a
  SQLite store.
- Admin configuration is driven by environment variables with safe defaults.
- The bot handles both Rubika and Telegram transports through the same code.

## Known limitations

- Answer quality depends on the underlying language model; the bot is intended
  to *assist*, not to replace authoritative policy decisions.
- The workflow coverage reflects a specific set of helpdesk use cases, not a
  general knowledge base.
- No production metrics (user counts, resolution rate) are published here;
  this is an internal project, not a public-facing service.

## Engineering notes

- **Framework:** [aiogram 3](https://aiogram.dev/) on Python.
- **Storage:** SQLite (single-file, no external service).
- **Configuration:** environment-driven, no secrets committed to the repo.

For the Telegram implementation see the [University Telegram Bot
repository](https://github.com/kharazmi-mohammadreza/university-telegram-bot),
and for the Rubika variant see the [University Bale Bot
repository](https://github.com/kharazmi-mohammadreza/University-bale-bot).
