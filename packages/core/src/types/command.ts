/**
 * Command: compiled operation bound to executor
 */

import { Operation } from './operation';
import { Capability } from './capability';

export interface Command {
  id: string;
  operation: Operation;
  capability: Capability;
  executionPlan: string; // how to execute this command
  validationRules?: ValidationRule[];
  metadata?: Record<string, unknown>;
}

export interface ValidationRule {
  name: string;
  type: 'pre' | 'post';
  condition: (result: unknown) => boolean | Promise<boolean>;
  message?: string;
}

export interface CommandResult {
  commandId: string;
  operationId: string;
  success: boolean;
  result?: unknown;
  error?: string;
  validationsPassed: string[];
  validationsFailed: string[];
  duration: number;
}
