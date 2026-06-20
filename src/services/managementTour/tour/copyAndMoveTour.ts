import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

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
  data: unknown;
};

export const copyAndMoveTour = createMutationFetcher<Request>(endpoints.MANAGEMENT_TOUR_COPY_MOVE_TOUR);

const useCopyAndMoveTour = () => {
  return useCreateMutation<Request>(endpoints.MANAGEMENT_TOUR_COPY_MOVE_TOUR);
};

export default useCopyAndMoveTour;
