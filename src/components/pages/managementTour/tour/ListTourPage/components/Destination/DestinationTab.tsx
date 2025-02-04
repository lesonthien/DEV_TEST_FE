import ScrollableTabs from 'src/components/material/ScrollableTabs';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import { DestinationEnum } from 'src/types/managementTour/destination';

import DestinationFilter from '.';

const DestinationTab = () => {
  const { onUpdateFilterObject } = useAPIFilterContext();
  return (
    <ScrollableTabs
      tabs={[
        {
          component: <DestinationFilter destinationType={DestinationEnum.TRONG_NUOC} />,
          label: 'Trong Nuoc',
          value: DestinationEnum.TRONG_NUOC,
        },
        {
          component: <DestinationFilter destinationType={DestinationEnum.NGOAI_NUOC} />,
          label: 'Ngoai Nuoc',
          value: DestinationEnum.NGOAI_NUOC,
        },
      ]}
      onChangeTab={(value) =>
        onUpdateFilterObject({
          destinationType: value,
          destinationId: undefined,
          routeId: undefined,
        })
      }
    />
  );
};

export default DestinationTab;
