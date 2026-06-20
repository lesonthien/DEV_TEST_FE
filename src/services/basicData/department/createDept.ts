import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateDept = {
  id: string;
  deptName: string;
  use: string;
  dateStop: string;
  userUpdate: string;
  timeUpdate: string;
  factNo: string;
  branchNo: string;
  manager: string;
};

export type ResponseCreateDept = {
  data: Record<string, unknown>;
};

export const createDept = createMutationFetcher<RequestCreateDept>(endpoints.BASIC_DATA_CREATE_DEPT);

const useCreateDept = () => {
  return useCreateMutation<RequestCreateDept>(endpoints.BASIC_DATA_CREATE_DEPT);
};

export default useCreateDept;
