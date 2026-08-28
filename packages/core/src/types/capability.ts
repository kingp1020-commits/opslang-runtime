/**
 * Capability: executor matching and routing
 */

export interface Capability {
  id: string;
  name: string;
  type: 'function' | 'service' | 'model' | 'human';
  verbsSupported: string[]; // verb names this capability can execute
  score?: (verb: string, inputs: Record<string, unknown>) => number;
  execute(operationId: string, inputs: Record<string, unknown>): Promise<unknown>;
}

export interface CapabilityRegistry {
  register(capability: Capability): void;
  get(id: string): Capability | undefined;
  findByVerb(verb: string): Capability[];
  scoreForOperation(verb: string, inputs: Record<string, unknown>): CapabilityScore[];
}

export interface CapabilityScore {
  capabilityId: string;
  score: number;
  reason?: string;
}
