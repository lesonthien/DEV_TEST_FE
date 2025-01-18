import { Box } from '@mui/material';
import endOfMonth from 'date-fns/endOfMonth';
import startOfMonth from 'date-fns/startOfMonth';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import Spinner from 'src/components/material/Spinner';
import ListTourPage from 'src/components/pages/managementTour/tour/ListTourPage';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation();
  const { onSetBreadcrum } = useLayoutAPI();
  const { onUpdateFilterObject } = useAPIFilterContext();
  const today = new Date();
  const startOfCurrentMonth = startOfMonth(today);
  const endOfCurrentMonth = endOfMonth(today);
  const filter = useFilterObjectContext<{ startDate: string; endDate: string }>();

  useEffect(() => {
    onSetBreadcrum([{ label: 'Tour List' }]);
    onUpdateFilterObject({ startDate: startOfCurrentMonth, endDate: endOfCurrentMonth });
  }, [onSetBreadcrum]);

  if (!filter || !Object?.keys(filter).length) {
    return (
      <Box display='flex' justifyContent='center'>
        <Spinner />
      </Box>
    );
  }

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <ModuleContextProvider module={ScreenName.MANAGEMENT_TOUR_LIST}>
        <ListTourPage />
      </ModuleContextProvider>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    props: {},
  };
});

export default Page;
