---
title: 'Coloration syntaxique avec Prism'
description: 'Une référence visuelle pour la coloration syntaxique Prism et les couleurs des tokens TypeScript.'
pubDate: 2026-12-04
author: 'Équipe Blast'
category: 'Développement'
translationKey: 'code-highlighting'
---

La coloration syntaxique facilite la lecture du code en distinguant visuellement les mots-clés, les types, les chaînes, les commentaires et les autres constructions du langage. Cette référence utilise TypeScript pour vérifier que le thème Prism donne à chaque catégorie de tokens une apparence claire et cohérente.

## Exemple TypeScript

Cet exemple combine interfaces, unions, classes, méthodes, expressions régulières, promesses et gestion des erreurs. Il couvre un large éventail de tokens Prism dans un extrait autonome.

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
 * Un petit outil de suivi des événements analytiques en mémoire.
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

Une bonne coloration doit améliorer la lisibilité sans devenir décorative. Les commentaires doivent rester discrets, les chaînes faciles à repérer, tandis que les opérateurs et la ponctuation doivent être suffisamment sobres pour ne pas détourner l’attention du code.
