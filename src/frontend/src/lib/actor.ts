import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";

/**
 * Typed backend actor hook. Re-creates the actor when the identity changes.
 * `actor` is null while the actor is being created.
 */
export function useBackend() {
  return useActor(createActor);
}
