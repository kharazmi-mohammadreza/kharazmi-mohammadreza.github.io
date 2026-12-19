---
title: "ThoughtBridge"
description: "An AI-assisted prompt builder that turns scattered, incomplete, or contradictory thoughts into structured, provider-portable prompts — in English and Persian."
description_fa: "یک راه‌انداز پرامپت هوش مصنوعی که فکرها و ایده‌های پراکنده، ناقص یا متضاد را به پرامپت‌های ساختاریافته و قابل‌انتقال بینِ ارائه‌دهندگان تبدیل می‌کند — به زبان فارسی و انگلیسی."
featured: true
status: production
tags:
  - python
  - ai
  - prompt-engineering
  - streamlit
  - security
stack:
  - Python
  - Streamlit
  - Gradio
  - Hugging Face Inference API
  - Pytest
github: "https://github.com/kharazmi-mohammadreza/thoughtbridge"
demo: "https://kharazmi-mohammadreza-thoughtbridge-streamlit-app-rzk1d7.streamlit.app/"
pubDatetime: 2026-12-19T00:00:00Z
---

ThoughtBridge turns scattered, incomplete, informal, sometimes contradictory English or Persian thoughts into structured, high-quality, provider-portable prompts through a five-stage workflow:

1. **Thought Input** — free text; no template is forced.
2. **Intent Understanding** — objective, expected outcome, context, requirements, constraints, preferences, missing information, contradictions.
3. **Intelligent Clarification** — one focused question at a time, skippable, remembered in-session.
4. **Prompt Engineering** — only relevant sections are included; the original intention is preserved; nothing is invented.
5. **Final Prompt** — a portable prompt plus structure notes, assumptions, and a Copy Prompt button.

Two modes:

| | Basic Mode (default) | AI Mode (optional) |
|---|---|---|
| How it works | Rule-based keyword / pattern matching | Hugging Face Inference API adapter |
| Needs credentials | None | `HF_API_TOKEN` / `THOUGHTBRIDGE_HF_TOKEN` |
| Availability | Always available, offline | Falls back to Basic Mode if no token is configured |

Basic Mode is the default and works offline with no API key. AI Mode is opt-in — credentials are read from environment variables only, never hardcoded, never committed, never printed.

## Security & quality

- SAST: bandit, semgrep — no issues
- Dependency scan: safety, pip-audit — no known vulnerabilities
- Secret scan: no tokens in code or git history
- User-input validation: HTML escaping on all rendered user data (XSS prevention)
- 50 automated tests with pytest — 50 passed, 1 skipped
- Hardened Dockerfile: non-root user, port 8501, healthcheck, Streamlit entrypoint
- Full audit report in `SECURITY-AUDIT.md` on the source repository

## Live demo

The app is deployed on Streamlit Community Cloud:
https://kharazmi-mohammadreza-thoughtbridge-streamlit-app-rzk1d7.streamlit.app/

---

## توضیحات فارسی

**ThoughtBridge** یک ابزار کمکی است که ایده‌های پراکنده، ناقص یا متضاد را به پرامپت‌های ساختاریافته و قابل استفاده در هر مدل زبانی تبدیل می‌کند.

**ویژگی‌ها:**
- ورودی آزاد: فقط فکر را بنویسید، نیازی به الگو نیست
- درک intention: هدف، می Output، زمینه، نیازها، محدودیت‌ها و معلومات مفقود استخراج می‌شود
- پرسش تکمیلی مرحله به مرحله (Deep Thinking) یا تولید سریع (Quick)
- دوبل زبانی: رابط کاربری به فارسی و انگلیسی
- حالت هوش مصنوعی اختیاری با Hugging Face API

**امنیت:**
- اسکن امنیتی (SAST) و اسکن وابستگی‌ها انجام شده
- ۵۰ تست اتوماتیک با pytest
- Dockerfile سخت‌شده (کاربر غیرروت، پورت ۸۵۰۱، healthcheck)
- گزارش کامل امنیت در `SECURITY-AUDIT.md`

**آدرس:**
- دمو زنده: https://kharazmi-mohammadreza-thoughtbridge-streamlit-app-rzk1d7.streamlit.app/
- کد منبع: https://github.com/kharazmi-mohammadreza/thoughtbridge
