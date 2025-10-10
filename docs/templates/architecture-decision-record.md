# ADR-[000X]: [Decision Title]

**Date:** [YYYY-MM-DD]  
**Status:** Proposed / Accepted / Deprecated  
**Author:** [Your Name]

---

## 🧩 Context

_Why we need this decision._

> Example:  
> Failed email jobs are lost when the SMTP server is down.  
> We need a retry mechanism that is lightweight and fault-tolerant.

---

## 🔀 Options

_Shortlist key options with 1–2 bullets each._

1. **Use Redis TTL** — simple, fast, but volatile
2. **Use RabbitMQ DLX** — native delay, low maintenance
3. **Use DB storage** — reliable, but heavy and slow

---

## ✅ Decision

_Which option we chose and how it’s applied._

> Adopt **RabbitMQ DLX** for retry handling.  
> Failed messages move to `mailer.retry.queue` (TTL = 15m) and auto-return to main exchange.

---

## 🧠 Rationale

_Why this was the best trade-off._

> DLX fits existing RabbitMQ infra, no new dependency, scalable, minimal code changes.

---

## 📈 Impact

_Highlight key system impacts._

- Affects: `mailer-service`, `notification-service`
- No DB change, small queue growth (~+3%)
- Fully backward compatible

---

## 🧾 Follow-ups

- Add metrics: `email_retry_count`, `email_failed_final`
- Update docs for queue topology
