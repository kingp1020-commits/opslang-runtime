/**
 * Intent: the human-expressed desired outcome
 */

export interface Intent {
  id: string;
  text: string;
  metadata?: Record<string, unknown>;
  timestamp?: Date;
}

export interface IntentCompilation {
  intent: Intent;
  operations: Operation[];
  reasoning: string;
}

import { Operation } from './operation';
