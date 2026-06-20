import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateScreen = {
  id: string;
  objName: string;
  anceObj: string;
  objLevel: number;
};

export type ResponseCreateScreen = {
  data: Record<string, unknown>;
};

export const createScreen = createMutationFetcher<RequestCreateScreen>(endpoints.SYSTEM_SETTINGS_CREATE_SCREEN);

const useCreateScreen = () => {
  return useCreateMutation<RequestCreateScreen>(endpoints.SYSTEM_SETTINGS_CREATE_SCREEN);
};

export default useCreateScreen;
