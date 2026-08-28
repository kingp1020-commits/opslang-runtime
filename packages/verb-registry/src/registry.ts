import { VerbSignature, VerbRegistry as IVerbRegistry } from '@opslang/core';

class VerbRegistry implements IVerbRegistry {
  private verbs: Map<string, VerbSignature> = new Map();

  register(verb: VerbSignature): void {
    if (this.verbs.has(verb.name)) {
      throw new Error(`Verb '${verb.name}' is already registered`);
    }
    this.verbs.set(verb.name, verb);
  }

  get(name: string): VerbSignature | undefined {
    return this.verbs.get(name);
  }

  list(): VerbSignature[] {
    return Array.from(this.verbs.values());
  }

  has(name: string): boolean {
    return this.verbs.has(name);
  }

  remove(name: string): boolean {
    return this.verbs.delete(name);
  }
}

const globalRegistry = new VerbRegistry();

export { VerbRegistry, globalRegistry };