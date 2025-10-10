# 🧩 Design Doc: [Feature / Module Name]

**Author:** [Your Name]  
**Date:** [YYYY-MM-DD]  
**Status:** Draft / In Review / Approved

---

## 🎯 1. Context / Problem

_Why this change is needed — summarize the issue or motivation in 2–3 sentences._

> Example:  
> Some email jobs fail due to temporary SMTP timeouts and are never retried.  
> We need a mechanism to automatically retry failed jobs to improve reliability.

---

## 💡 2. Proposed Solution

_Short overview of the technical approach — what will be built and how._

- Add retry mechanism with exponential backoff (max 3 retries)
- Use Redis to store retry count and delay time
- Retry worker re-queues failed jobs after delay
- Add Prometheus metric: `email_retry_count`

---

## ⚙️ 3. Implementation Details

_List main code, infra, or API changes (focus on what devs need to know)._

| Component                | Change                                   |
| ------------------------ | ---------------------------------------- |
| **mailer-service**       | Add retry worker, Redis integration      |
| **notification-service** | Listen to `email.failed` events          |
| **New env vars**         | `EMAIL_RETRY_LIMIT`, `EMAIL_RETRY_DELAY` |
| **Queue**                | `mailer.retry.queue` (DLX-based)         |

---

## 🧠 4. Impact / Risks

- Slightly higher Redis memory usage (+2%)
- No DB schema change → backward compatible
- Minor increase in latency under heavy load

---

## 📈 5. Monitoring & Rollout

- Add Grafana dashboard for retry metrics
- Rollout: enable via feature flag `ENABLE_EMAIL_RETRY=true`
- Rollback: disable worker in env

---

## ❓ 6. Open Questions

- Should retries differ between environments (e.g., prod vs staging)?
- Should final failed jobs go to DLQ for manual review?
