export enum SUBMISSION_ENUM {
  COLLECT_EMAIL = "collect_email",
}

export interface SubmissionPayload {
  email: string;
  type: SUBMISSION_ENUM;
  content: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  metadata?: Record<string, any>;
}
