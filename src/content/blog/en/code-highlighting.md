---
title: 'Code highlighting with Prism'
description: 'A visual reference for Prism syntax highlighting and TypeScript token colors.'
pubDate: 2026-12-04
author: 'Blast Team'
category: 'Development'
translationKey: 'code-highlighting'
---

Syntax highlighting makes code easier to scan by visually separating keywords, types, strings, comments and other language constructs. This reference uses TypeScript to check that the Prism theme gives every token category a clear and consistent treatment.

## TypeScript example

The example combines interfaces, unions, classes, methods, regular expressions, promises and error handling. These constructs exercise a broad range of Prism tokens in one self-contained snippet.

```ts
interface TaskOptions {
  readonly task: string;
  retries?: number;
  completed?: boolean;
  metadata?: Record<string, string>;
}

type TaskStatus = 'pending' | 'completed' | 'failed';

interface TaskEvent {
  id: string;
  name: string;
  status: TaskStatus;
  timestamp: number;
  payload: Record<string, unknown>;
}

/**
 * A small in-memory tracker for product analytics events.
 */
export class TaskTracker {
  private static readonly endpoint = 'https://api.example.com/tasks';
  private readonly events: TaskEvent[] = [];

  constructor(private readonly options: TaskOptions) {}

  async track(status: TaskStatus, payload: Record<string, unknown>): Promise<TaskEvent> {
    const taskId = crypto.randomUUID();
    const timestamp = Date.now();
    const name = this.options.task.trim().toLowerCase();
    const isValidName = /^[a-z][a-z0-9_]*$/.test(name);

    if (!isValidName) {
      throw new Error(`Invalid task name: ${name}`);
    }

    const event: TaskEvent = {
      id: taskId,
      name,
      status,
      timestamp,
      payload: { ...payload, retries: this.options.retries ?? 0 },
    };

    this.events.push(event);

    const response = await fetch(TaskTracker.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(event),
    });

    if (!response.ok) {
      throw new Error(`Tracking failed: ${response.status}`);
    }

    return event;
  }
}

const tracker = new TaskTracker({
  task: 'report_created',
  retries: 3,
  completed: false,
});

tracker
  .track('completed', {
    projectId: 42,
    format: 'pdf',
  })
  .catch((error: unknown) => console.error(error));
```

Good highlighting should improve readability without becoming decorative. In particular, comments should remain quiet, strings should be easy to spot, and syntax such as operators or punctuation should stay subtle enough to avoid distracting from the code itself.
