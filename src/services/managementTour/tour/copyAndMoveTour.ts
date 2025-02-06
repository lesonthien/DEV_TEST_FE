import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export enum TourAction {
  COPY = 1,
  CUT = 0,
}

export type Request = {
  tourId: string;
  routeIdOld: string;
  routeIdNew: string;
  kind: TourAction;
};
export type Response = {
  status: number;
  data: any;
};

export function copyAndMoveTour(request: Request): Promise<Response> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.MANAGEMENT_TOUR_COPY_MOVE_TOUR,
    ...request,
  });
}

const useCopyAndMoveTour = () => {
  return useMutation({
    mutationFn: copyAndMoveTour,
  });
};

export default useCopyAndMoveTour;
