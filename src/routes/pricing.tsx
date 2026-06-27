import { createFileRoute, stripSearchParams } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';

const defaults = { billing: 'monthly' } as const;

// Leaf route adds its own `billing` search param on top of the root's `page`.
export const Route = createFileRoute('/pricing')({
  validateSearch: zodValidator(z.object({ billing: z.enum(['monthly', 'yearly']).default('monthly') })),
  search: { middlewares: [stripSearchParams(defaults)] },
  component: Page,
});

function Page() {
  // Should be { page: number; billing: 'monthly' | 'yearly' }
  return Route.useSearch().billing;
}
