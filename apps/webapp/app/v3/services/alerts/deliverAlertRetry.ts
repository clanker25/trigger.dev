export const DELIVER_ALERT_MAX_ATTEMPTS = 4;

// redis-worker attempts are 0-based
export const isLastDeliverAlertAttempt = (attempt: number) =>
  attempt + 1 >= DELIVER_ALERT_MAX_ATTEMPTS;
