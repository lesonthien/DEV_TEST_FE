import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export function createUpdateFetcher<TRequest extends { id: string }>(endpoint: string) {
  return function update(request: TRequest): Promise<{ data: unknown }> {
    const { id, ...body } = request;
    return internalApiInstance.patch(endpoints.LOCAL_API_PREFIX_AUTH, {
      url: formatString(endpoint, { id }),
      ...body,
    });
  };
}

export function useUpdateMutation<TRequest extends { id: string }>(endpoint: string) {
  const update = createUpdateFetcher<TRequest>(endpoint);

  return useMutation({
    mutationFn: update,
  });
}
