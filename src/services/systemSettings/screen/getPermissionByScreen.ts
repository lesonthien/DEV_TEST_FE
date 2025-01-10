import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PermissionByScreenNo } from 'src/types/systemSettings/screen';
import { PagingDataRequest } from 'src/types/paging';
import { formatString } from 'src/libs/utils';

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
