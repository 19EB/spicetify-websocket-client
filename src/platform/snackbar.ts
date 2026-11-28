// Spotify's toasts come from notistack. Its SnackbarProvider puts
// { enqueueSnackbar, closeSnackbar } on a React context near the root, the same object
// Spicetify exposes as Spicetify.Snackbar, so like the registry we find it by walking the
// fiber tree for a provider carrying that value.

import { findFiberRoot, Fiber } from "./registry";

export type SnackbarVariant = "default" | "error" | "success" | "warning" | "info";

export interface Snackbar {
  enqueueSnackbar(message: string, options?: { variant?: SnackbarVariant; autoHideDuration?: number }): unknown;
  closeSnackbar(key?: unknown): void;
}

const MAX_FIBER_NODES = 200_000;

const isSnackbar = (value: unknown): value is Snackbar => {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<Snackbar>;
  return typeof candidate.enqueueSnackbar === "function" && typeof candidate.closeSnackbar === "function";
};

let cached: Snackbar | null = null;

// Returns null until React has mounted the provider. The provider lives for the life of
// the page, so a hit is memoised and misses are retried on the next call.
export const findSnackbar = (): Snackbar | null => {
  if (cached) return cached;

  const root = findFiberRoot();
  if (!root) return null;

  const stack: Fiber[] = [root];
  let visited = 0;
  while (stack.length > 0 && visited < MAX_FIBER_NODES) {
    const fiber = stack.pop() as Fiber;
    visited++;

    const props = fiber.memoizedProps as { value?: unknown } | null | undefined;
    if (props && typeof props === "object" && isSnackbar(props.value)) {
      cached = props.value;
      return cached;
    }

    if (fiber.child) stack.push(fiber.child);
    if (fiber.sibling) stack.push(fiber.sibling);
  }
  return null;
};
