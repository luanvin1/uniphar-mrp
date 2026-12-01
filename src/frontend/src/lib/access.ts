import { useBackend } from "@/lib/actor";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const accessKeys = {
  myAccess: ["access", "myAccess"] as const,
  requests: ["access", "requests"] as const,
  departments: ["access", "departments"] as const,
};

/** The caller's own access record (creates a pending record on first call). */
export function useMyAccess() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: accessKeys.myAccess,
    queryFn: async () => {
      if (!actor) throw new Error("Backend indisponível");
      return actor.getMyAccess();
    },
    enabled: !!actor && !isFetching,
    retry: false,
  });
}

/** Admin-only: every access record, newest first. */
export function useAccessRequests(enabled: boolean) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: accessKeys.requests,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAccessRequests();
    },
    enabled: enabled && !!actor && !isFetching,
  });
}

/** The fixed department list. */
export function useDepartments() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: accessKeys.departments,
    queryFn: async () => {
      if (!actor) return [];
      return actor.listDepartments();
    },
    enabled: !!actor && !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useApproveAccess() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      target,
      department,
    }: {
      target: Principal;
      department: string;
    }) => {
      if (!actor) throw new Error("Backend indisponível");
      return actor.approveAccess(target, department);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: accessKeys.requests });
    },
  });
}

export function useRejectAccess() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (target: Principal) => {
      if (!actor) throw new Error("Backend indisponível");
      return actor.rejectAccess(target);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: accessKeys.requests });
    },
  });
}
