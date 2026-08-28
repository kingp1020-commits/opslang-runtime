import { Operation, OperationResult } from '@opslang/core';

export async function executeRead(operation: Operation): Promise<OperationResult> {
  const resource = operation.inputs.resource as string;
  return {
    operationId: operation.id,
    verb: 'read',
    outputs: { data: { resource, timestamp: new Date() } },
    status: 'success',
    duration: Math.random() * 100,
  };
}

export async function executeWrite(operation: Operation): Promise<OperationResult> {
  const resource = operation.inputs.resource as string;
  const data = operation.inputs.data;
  return {
    operationId: operation.id,
    verb: 'write',
    outputs: { result: { written: true, resource, bytesWritten: JSON.stringify(data).length } },
    status: 'success',
    duration: Math.random() * 150,
  };
}

export async function executeCompute(operation: Operation): Promise<OperationResult> {
  const expression = operation.inputs.expression as string;
  let result: unknown;
  try {
    result = Function('context', `return ${expression}`)(operation.inputs.context || {});
  } catch (e) {
    return {
      operationId: operation.id,
      verb: 'compute',
      outputs: {},
      status: 'failed',
      error: String(e),
      duration: Math.random() * 50,
    };
  }
  return {
    operationId: operation.id,
    verb: 'compute',
    outputs: { result },
    status: 'success',
    duration: Math.random() * 50,
  };
}

export async function executeValidate(operation: Operation): Promise<OperationResult> {
  const subject = operation.inputs.subject;
  const schema = operation.inputs.schema as Record<string, unknown>;
  
  const validation = {
    valid: true,
    errors: [] as string[],
  };

  if (schema && typeof schema === 'object' && 'required' in schema) {
    const required = schema.required as string[];
    for (const field of required) {
      if (!(field in (subject as Record<string, unknown>))) {
        validation.valid = false;
        validation.errors.push(`Missing required field: ${field}`);
      }
    }
  }

  return {
    operationId: operation.id,
    verb: 'validate',
    outputs: { validation },
    status: 'success',
    duration: Math.random() * 30,
  };
}

export async function executeTransform(operation: Operation): Promise<OperationResult> {
  const input = operation.inputs.input;
  const transformation = operation.inputs.transformation as string;
  
  let output = input;
  if (transformation === 'uppercase' && typeof input === 'string') {
    output = input.toUpperCase();
  } else if (transformation === 'lowercase' && typeof input === 'string') {
    output = input.toLowerCase();
  } else if (transformation === 'stringify') {
    output = JSON.stringify(input);
  } else if (transformation === 'parse' && typeof input === 'string') {
    try {
      output = JSON.parse(input);
    } catch (e) {
      return {
        operationId: operation.id,
        verb: 'transform',
        outputs: {},
        status: 'failed',
        error: `Parse error: ${e}`,
        duration: Math.random() * 30,
      };
    }
  }

  return {
    operationId: operation.id,
    verb: 'transform',
    outputs: { output },
    status: 'success',
    duration: Math.random() * 40,
  };
}

export async function executeAggregate(operation: Operation): Promise<OperationResult> {
  const items = operation.inputs.items as unknown[];
  const aggregation = operation.inputs.aggregation as string;
  
  let result: unknown;
  if (aggregation === 'count') {
    result = items.length;
  } else if (aggregation === 'sum' && items.every((i) => typeof i === 'number')) {
    result = (items as number[]).reduce((a, b) => a + b, 0);
  } else if (aggregation === 'concat' && items.every((i) => typeof i === 'string')) {
    result = (items as string[]).join('');
  } else {
    result = items;
  }

  return {
    operationId: operation.id,
    verb: 'aggregate',
    outputs: { result },
    status: 'success',
    duration: Math.random() * 60,
  };
}

export async function executePersist(operation: Operation): Promise<OperationResult> {
  const location = operation.inputs.location as string;
  const data = operation.inputs.data;
  
  return {
    operationId: operation.id,
    verb: 'persist',
    outputs: {
      receipt: {
        location,
        persisted: true,
        timestamp: new Date(),
        dataSize: JSON.stringify(data).length,
      },
    },
    status: 'success',
    duration: Math.random() * 200,
  };
}