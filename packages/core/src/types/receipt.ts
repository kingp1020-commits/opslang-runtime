/**
 * Receipt: execution telemetry and Command Receipt
 */

import { CommandResult } from './command';
import { ValidationResult } from './validation';

export interface CommandReceipt {
  id: string;
  intentId: string;
  timestamp: Date;
  status: 'success' | 'partial' | 'failed';
  commandResults: CommandResult[];
  validationResults: ValidationResult[];
  metadata: {
    totalDuration: number;
    operationsCount: number;
    successCount: number;
    failureCount: number;
  };
}

export interface ReceiptSummary {
  receiptId: string;
  outcome: string;
  keyMetrics: Record<string, unknown>;
  reusablePatterns: string[];
}
