/**
 * Graph: dependency-first execution planning
 */

import { Operation } from './operation';

export interface ExecutionGraph {
  id: string;
  operations: Operation[];
  edges: Edge[]; // dependencies
  plan: ExecutionPlan;
}

export interface Edge {
  from: string; // operation ID
  to: string; // operation ID
  dataFlow?: Record<string, string>; // output -> input mappings
}

export interface ExecutionPlan {
  stages: Stage[];
  totalEstimatedDuration?: number;
}

export interface Stage {
  level: number;
  operations: string[]; // operation IDs that can run in parallel
}
