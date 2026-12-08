# Security Specification: Remidial ASAS I PAI Kelas VIII

## 1. Data Invariants
- Every `exam_results/{resultId}` record must have a valid alphanumeric/hyphen/underscore `resultId` (`^[a-zA-Z0-9_\-]+$`, length 8..128), bounded string lengths (`studentName` 2..100, `studentClass` 1..30, `absentNumber` `^[0-9]{1,3}$`), valid score range (`0..100`), `totalQuestions == 40`, and server-enforced `submittedAt == request.time`.
- `exam_results` contains student identity (`studentName`, `studentClass`, `absentNumber`) and therefore **never** allows public `get`, `list`, `update`, or `delete`. Only verified Admin (`pujirahmat80@guru.smp.belajar.id` with `email_verified == true` or listed in `admins/{uid}`) can read, list, update, or delete exam results.
- Every `exam_notifications/{resultId}` record contains **no PII** and must be created atomically alongside `exam_results/{resultId}` (`existsAfter`), with `createdAt == request.time` and `updatedAt == request.time`.
- Non-admin clients cannot list `exam_notifications`, cannot update `exam_notifications`, and cannot delete `exam_notifications`. Only `isAdmin()` can list, update `teacherNote`, or delete notifications.

## 2. The "Dirty Dozen" Payloads
1. **Shadow Field Injection on `exam_results`**: Including an extra ghost key `isAdmin: true` in `create` must fail `keys().hasOnly(...)`.
2. **Oversized ID Poisoning**: Attempting `create` at `/exam_results/AAAA...` (>128 chars) or invalid characters (`../foo`) must fail `isValidId(resultId)`.
3. **Oversized `studentName` Resource Poisoning**: `studentName` > 100 chars must fail schema validation.
4. **Score Tampering (Out of Range)**: `score: 150` or `score: -10` must fail `score >= 0 && score <= 100`.
5. **Status/Passed Mismatch**: `score: 60, passed: true, status: "TUNTAS"` must fail consistency invariant `(data.score >= 80 && data.passed == true && data.status == "TUNTAS") || (data.score < 80 && data.passed == false && data.status == "BELUM_TUNTAS")`.
6. **Client-Forged Timestamp**: Setting `submittedAt` to a past/future static timestamp instead of `request.time` must fail.
7. **Unauthorized `list` on `exam_results`**: Unauthenticated user or non-admin authenticated user listing `exam_results` must fail `PERMISSION_DENIED`.
8. **Unauthorized `get` on `exam_results`**: Non-admin attempting `get` on `/exam_results/{id}` must fail `PERMISSION_DENIED`.
9. **Unauthorized `delete` on `exam_results`**: Non-admin attempting `delete` on `/exam_results/{id}` must fail.
10. **Email Spoofing Attack**: User with unverified email `email_verified: false` claiming `pujirahmat80@guru.smp.belajar.id` must fail `isAdmin()`.
11. **Orphaned Notification (Atomicity Violation)**: Creating `exam_notifications/{id}` without atomically creating `exam_results/{id}` in the same batch must fail `existsAfter(...)`.
12. **Privilege Escalation on `admins/{uid}`**: Authenticated user trying to create `/admins/{myUid}` to grant themselves admin role must fail `allow create: if false`.
