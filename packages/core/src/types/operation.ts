/**
 * Operation: decomposed unit of work
 */

import { VerbSignature } from './verb';

export interface Operation {
  id: string;
  verb: string; // reference to VerbSignature.name
  inputs: Record<string, unknown>;
  dependencies?: string[]; // operation IDs this depends on
  metadata?: Record<string, unknown>;
}

export interface OperationResult {
  operationId: string;
  verb: string;
  outputs: Record<string, unknown>;
  status: 'success' | 'failed' | 'skipped';
  error?: string;
  duration?: number;
}
