# Security Specification — Latihan ASAS Kelas 7

## 1. Data Invariants
1. **Strict Schema Enforcement**: Every document in `/attempts/{attemptId}` must contain exactly the 10 allowed keys (`studentName`, `subjectId`, `subjectName`, `score`, `correctCount`, `totalQuestions`, `percentage`, `durationSeconds`, `createdAt`, `answers`) and no ghost/extra fields.
2. **Server Timestamp Integrity**: `createdAt` must strictly equal `request.time` on creation (`serverTimestamp()`). Client-forged timestamps are rejected.
3. **Domain Bounds**:
   - `studentName`: non-empty string, 1..40 chars, and not equal to `"RIJAL"` (case-insensitive check on client, length/type enforced on rules).
   - `subjectId`: strictly one of the 15 official MTsN 7 Klaten subjects (`'bahasa-indonesia'`, `'quran-hadits'`, `'ipa'`, `'fikih'`, `'bahasa-inggris'`, `'akidah-akhlak'`, `'seni-budaya'`, `'matematika'`, `'ski'`, `'pjok'`, `'bahasa-arab'`, `'ips'`, `'pkn'`, `'bahasa-jawa'`, `'informatika'`).
   - `score` and `percentage`: number in `[0, 100]`.
   - `correctCount`: integer in `[0, 100]`, and `correctCount <= totalQuestions`.
   - `totalQuestions`: integer in `[1, 100]`.
   - `durationSeconds`: integer in `[0, 14400]`.
   - `answers`: list with size `1..100`, first element validated as a map.
4. **Immutability**: Once submitted, quiz attempts cannot be modified (`allow update: if false;`).
5. **Path Hardening**: All single-document operations (`get`, `create`, `delete`) validate `isValidId(attemptId)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. "Dirty Dozen" Payloads
1. **Shadow/Ghost Field Injection**: `{ ...validAttempt, isAdmin: true }` -> Rejected by `hasOnly(...)`.
2. **Missing Required Field**: `{ studentName: "Budi", score: 80 }` -> Rejected by `hasAll(...)`.
3. **Oversized `studentName` (DoW)**: `{ ...validAttempt, studentName: "A".repeat(500) }` -> Rejected by `.size() <= 40`.
4. **Invalid `subjectId`**: `{ ...validAttempt, subjectId: "fisika-kuantum" }` -> Rejected by `in [...]`.
5. **Forged Score > 100**: `{ ...validAttempt, score: 999 }` -> Rejected by `score <= 100`.
6. **Negative Score**: `{ ...validAttempt, score: -10 }` -> Rejected by `score >= 0`.
7. **Inconsistent `correctCount > totalQuestions`**: `{ ...validAttempt, correctCount: 25, totalQuestions: 20 }` -> Rejected by `correctCount <= totalQuestions`.
8. **Client-Forged Timestamp**: `{ ...validAttempt, createdAt: Timestamp.fromDate(new Date('2020-01-01')) }` -> Rejected by `createdAt == request.time`.
9. **Unbounded `answers` Array (DoW)**: `{ ...validAttempt, answers: new Array(150).fill(...) }` -> Rejected by `answers.size() <= 100`.
10. **Invalid `answers` Element Type**: `{ ...validAttempt, answers: ["invalid"] }` -> Rejected by `answers[0] is map`.
11. **ID Poisoning**: Creating `/attempts/` with doc ID `"bad id with spaces / 1500 chars"` -> Rejected by `isValidId(attemptId)`.
12. **Attempt Mutation (Update Tampering)**: Calling `updateDoc` to raise `score` from `60` to `100` -> Rejected by `allow update: if false;`.
