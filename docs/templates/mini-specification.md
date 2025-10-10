# 🧾 Specification: [Feature Title]

> _Short description of the feature or improvement (1–2 lines)._

---

## 🎯 Context / Problem

_Why this change is needed. Describe the issue, limitation, or business goal._

Example:

> Current email-sending flow fails when the SMTP server is down, causing lost jobs.

---

## 💡 Proposed Solution

_Describe the core idea or technical approach clearly and concisely._

- Implement retry mechanism with exponential backoff (max 3 attempts).
- Use Redis to store retry count (`email:retry:{jobId}`) with TTL = 15m.
- A background worker re-publishes failed jobs to `mailer.queue`.
- Add metrics to monitor success/failure rates.

---

## ⚙️ Technical Details

_List the key technical points, such as changes in code, DB, events, or configuration._

| Item                  | Description                              |
| --------------------- | ---------------------------------------- |
| **Affected services** | `mailer-service`, `notification-service` |
| **DB changes**        | None                                     |
| **New env vars**      | `EMAIL_RETRY_LIMIT`, `EMAIL_RETRY_DELAY` |
| **Queue / Exchange**  | `mailer.retry.queue` → `mailer.exchange` |

---

## 🧠 Impact / Risks

_Explain what could be affected, performance considerations, or compatibility issues._

- Slight increase in Redis usage (+2%)
- Backward compatible (no schema change)
- Expected delivery rate improvement: 92% → 99%

---

## ❓ Open Questions / Notes

_List anything uncertain or requiring further discussion._

- Should we alert admin after all retries fail?
- Should failed jobs be logged to Sentry?

---

## ✅ Acceptance Criteria

_Checklist for done definition._

- [ ] Retries trigger on failure
- [ ] Retry count and results logged clearly
- [ ] No job loss after SMTP timeout

---

## 👤 Ownership

| Role         | Name                     |
| ------------ | ------------------------ |
| **Owner**    | Otis                     |
| **Reviewer** | [Add reviewer name here] |
