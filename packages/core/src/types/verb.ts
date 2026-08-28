/**
 * Verb: operational action specification
 */

export type VerbType =
  | 'read'
  | 'write'
  | 'compute'
  | 'route'
  | 'validate'
  | 'transform'
  | 'aggregate'
  | 'persist';

export interface VerbSignature {
  name: string;
  type: VerbType;
  inputs: ParameterSpec[];
  outputs: ParameterSpec[];
  requires?: string[]; // capability requirements
}

export interface ParameterSpec {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'object' | 'array';
  required: boolean;
  description?: string;
}

export interface VerbRegistry {
  register(verb: VerbSignature): void;
  get(name: string): VerbSignature | undefined;
  list(): VerbSignature[];
}
