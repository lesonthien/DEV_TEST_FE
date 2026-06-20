import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type CreateResponse = {
  data: Record<string, unknown>;
};

export function createMutationFetcher<TRequest>(endpoint: string) {
  return function create(request: TRequest): Promise<CreateResponse> {
    return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
      url: endpoint,
      ...request,
    });
  };
}

export function useCreateMutation<TRequest>(endpoint: string) {
  const create = createMutationFetcher<TRequest>(endpoint);

  return useMutation({
    mutationFn: create,
  });
}
