import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { ActionEnum } from 'src/types/user';

export type Request = {
  id: string;
  objNo: string;
  permissions: ActionEnum[];
};

export type Response = {
  data: {};
};

export function updateData(request: Request): Promise<Response> {
  return internalApiInstance.patch(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: formatString(endpoints.SYSTEM_SETTINGS_UPDATE_PERMISSION_SCREEN_BY_ROLE, {
      id: request.id,
      objNo: request.objNo,
    }),
    permissions: request.permissions,
  });
}

const useUpdatePerimissionByScreen = () => {
  return useMutation({
    mutationFn: updateData,
  });
};

export default useUpdatePerimissionByScreen;
