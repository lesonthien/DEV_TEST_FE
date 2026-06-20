import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type DeleteRequest = {
  id: string;
};

export function createDeleteFetcher(endpoint: string) {
  return function remove(request: DeleteRequest): Promise<DeleteRequest> {
    return internalApiInstance.delete(endpoints.LOCAL_API_PREFIX_AUTH, {
      params: {
        url: formatString(endpoint, { id: request.id }),
      },
    });
  };
}

export function useDeleteMutation(endpoint: string) {
  const remove = createDeleteFetcher(endpoint);

  return useMutation({
    mutationFn: remove,
  });
}
