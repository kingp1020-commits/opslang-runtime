/**
 * Validation: acceptance gates and rules
 */

import { CommandResult } from './command';

export interface ValidationGate {
  id: string;
  name: string;
  rules: ValidationRule[];
  onFailure: 'skip' | 'retry' | 'fail';
}

export interface ValidationRule {
  id: string;
  name: string;
  evaluate(result: CommandResult): Promise<ValidationResult>;
}

export interface ValidationResult {
  ruleId: string;
  passed: boolean;
  reason?: string;
  severity: 'critical' | 'warning' | 'info';
}
