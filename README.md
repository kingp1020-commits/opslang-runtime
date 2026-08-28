# OPSLANG // RUNTIME

**Intent → Operations → Intelligence → Outcome**

OPSLANG Runtime is an original, model-agnostic execution architecture for compiling human intent into operational functions, operational verbs, commands, dependency graphs, executor routes, validation gates, Command Receipts, and reusable Instruction Capital.

## Product thesis

Most AI systems start with the executor: choose a model, agent, or tool.

OPSLANG starts one level higher:

> **What must happen?**

The runtime first understands the desired outcome, decomposes the work into distinct operations, routes each operation to an appropriate capability, validates execution, synthesizes the result, and preserves successful execution architecture.

## Core pipeline

```text
Human Intent
  ↓
Intent Compiler
  ↓
Function Decomposer
  ↓
Verb Router
  ↓
Command Compiler
  ↓
Graph Engine
  ↓
Capability Router
  ↓
Execution Runtime
  ↓
Validation Engine
  ↓
Synthesis
  ↓
Command Receipt
  ↓
Instruction Capital
```

## Repository structure

```text
apps/
  api/                    HTTP/API surface
  web/                    future operator interface
packages/
  core/                   canonical runtime types
  verb-registry/          operational verb specifications
  capability-router/      executor matching and scoring
  graph-engine/           dependency-first execution planning
  validation/             validation gates and acceptance rules
  receipts/               execution telemetry / Command Receipts
  instruction-capital/    reusable validated execution assets
docs/
  ARCHITECTURE.md
  DATA_MODEL.md
  ROADMAP.md
examples/
  demo.ts                  minimal compile → route demonstration
```

## MVP API

```text
POST /compile
POST /route
POST /execute
POST /validate
POST /save
```

## Design laws

1. Outcome before output.
2. Function before executor.
3. Verb before command.
4. Dependency before sequence.
5. Capability does not equal authority.
6. Validation before acceptance.
7. Proven execution becomes Instruction Capital.

## IP hygiene

This repository is an original OPSLANG implementation. It should not copy source code, UI assets, proprietary renderer code, or protected implementation details from third-party projects used for architectural research.
