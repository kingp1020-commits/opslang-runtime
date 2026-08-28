/**
 * Execution: runtime invocation and state
 */

import { CommandResult } from './command';
import { ExecutionGraph } from './graph';

export interface ExecutionSession {
  id: string;
  graph: ExecutionGraph;
  status: 'pending' | 'running' | 'completed' | 'failed';
  startedAt?: Date;
  completedAt?: Date;
  results: Map<string, CommandResult>;
}

export interface ExecutionContext {
  session: ExecutionSession;
  currentStage: number;
  completedOperations: Set<string>;
  failedOperations: Set<string>;
  stateSnapshot: Record<string, unknown>;
}
