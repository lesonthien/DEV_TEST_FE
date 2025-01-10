import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreateScreen = {
  id: string;
  objName: string;
  anceObj: string;
  objLevel: number;
};

export type ResponseCreateScreen = {
  data: {};
};

export function createScreen(request: RequestCreateScreen): Promise<ResponseCreateScreen> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.SYSTEM_SETTINGS_CREATE_SCREEN,
    ...request,
  });
}

const useCreateScreen = () => {
  return useMutation({
    mutationFn: createScreen,
  });
};

export default useCreateScreen;
