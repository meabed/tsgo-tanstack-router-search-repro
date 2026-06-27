import { createRootRoute, Outlet } from '@tanstack/react-router';
import { zodValidator } from '@tanstack/zod-adapter';
import { z } from 'zod';

// Root route validates a shared search schema (e.g. pagination shared by all routes).
export const Route = createRootRoute({
  validateSearch: zodValidator(z.object({ page: z.coerce.number().default(1) })),
  component: () => <Outlet />,
});
