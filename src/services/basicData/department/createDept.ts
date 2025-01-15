import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Company } from 'src/types/systemSettings/company';
export type RequestCreateDept = {
  id: string;
  deptName: string;
  use: string;
  dateStop: string;
  userUpdate: string;
  timeUpdate: string;
  factId: string;
  branchId: string;
  manager: string;
};

export type ResponseCreateDept = {
  data: {};
};

export function createDept(request: RequestCreateDept): Promise<ResponseCreateDept> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_DEPT,
    ...request,
  });
}

const useCreateDept = () => {
  return useMutation({
    mutationFn: createDept,
  });
};

export default useCreateDept;
