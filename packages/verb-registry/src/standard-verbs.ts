import { VerbSignature, ParameterSpec } from '@opslang/core';

const stringParam = (name: string, required = true): ParameterSpec => ({
  name,
  type: 'string',
  required,
  description: `String parameter: ${name}`,
});

const objectParam = (name: string, required = true): ParameterSpec => ({
  name,
  type: 'object',
  required,
  description: `Object parameter: ${name}`,
});

const arrayParam = (name: string, required = true): ParameterSpec => ({
  name,
  type: 'array',
  required,
  description: `Array parameter: ${name}`,
});

export const StandardVerbs = {
  READ: {
    name: 'read',
    type: 'read',
    inputs: [stringParam('resource')],
    outputs: [objectParam('data')],
    requires: [],
  } as VerbSignature,

  WRITE: {
    name: 'write',
    type: 'write',
    inputs: [stringParam('resource'), objectParam('data')],
    outputs: [objectParam('result')],
    requires: [],
  } as VerbSignature,

  COMPUTE: {
    name: 'compute',
    type: 'compute',
    inputs: [stringParam('expression'), objectParam('context', false)],
    outputs: [objectParam('result')],
    requires: [],
  } as VerbSignature,

  ROUTE: {
    name: 'route',
    type: 'route',
    inputs: [stringParam('target'), objectParam('payload')],
    outputs: [objectParam('routed')],
    requires: [],
  } as VerbSignature,

  VALIDATE: {
    name: 'validate',
    type: 'validate',
    inputs: [objectParam('subject'), objectParam('schema')],
    outputs: [objectParam('validation')],
    requires: [],
  } as VerbSignature,

  TRANSFORM: {
    name: 'transform',
    type: 'transform',
    inputs: [objectParam('input'), stringParam('transformation')],
    outputs: [objectParam('output')],
    requires: [],
  } as VerbSignature,

  AGGREGATE: {
    name: 'aggregate',
    type: 'aggregate',
    inputs: [arrayParam('items'), stringParam('aggregation')],
    outputs: [objectParam('result')],
    requires: [],
  } as VerbSignature,

  PERSIST: {
    name: 'persist',
    type: 'persist',
    inputs: [stringParam('location'), objectParam('data')],
    outputs: [objectParam('receipt')],
    requires: [],
  } as VerbSignature,
};