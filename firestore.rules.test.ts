/**
 * Security rules specification tests ("Dirty Dozen" verification matrix).
 * Reference specification for @firebase/rules-unit-testing against firestore.rules.
 */
export const dirtyDozenCases = [
  {
    id: 1,
    name: 'Shadow field injection on exam_results',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Oversized document ID poisoning',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Oversized studentName resource poisoning (>100 chars)',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Score tampering out of range (>100 or <0)',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Status/passed mismatch against score threshold 80',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Client-forged submittedAt timestamp',
    collection: 'exam_results',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Unauthorized list query on exam_results',
    collection: 'exam_results',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Unauthorized get on exam_results PII',
    collection: 'exam_results',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Unauthorized delete on exam_results',
    collection: 'exam_results',
    operation: 'delete',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Email spoofing with email_verified: false',
    collection: 'exam_results',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Orphaned exam_notifications without atomic exam_results',
    collection: 'exam_notifications',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Self-assigned admin privilege escalation',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
] as const;
