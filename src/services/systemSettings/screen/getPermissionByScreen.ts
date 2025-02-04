import { useQuery } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest } from 'src/types/paging';
import { PermissionByScreenNo } from 'src/types/systemSettings/screen';

export type Request = PagingDataRequest & {
  anceObj?: string;
};

export type Response = {
  data: PermissionByScreenNo[];
};

export function getData(objNo: string): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: formatString(endpoints.SYSTEM_SETTINGS_GET_PERMISSION_SCREEN_BY_ROLE, { objNo }),
    },
  });
}

const useListPermissionByScreen = (objNo: string) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_PERMISSION_SCREEN_BY_ROLE, objNo],
    queryFn: () => getData(objNo),
  });

  return {
    data: data?.data || [],
    ...others,
  };
};

export default useListPermissionByScreen;
