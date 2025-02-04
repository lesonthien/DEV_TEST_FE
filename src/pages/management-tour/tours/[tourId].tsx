import endOfMonth from 'date-fns/endOfMonth';
import startOfMonth from 'date-fns/startOfMonth';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import TourDetailPage from 'src/components/pages/managementTour/tour/TourDetailPage';
import { Routes } from 'src/constants/route';
import { FilterContextProvider } from 'src/context/filterContext/provider';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation();
  const { onSetBreadcrum } = useLayoutAPI();
  const today = new Date();
  const startOfCurrentMonth = startOfMonth(today);
  const endOfCurrentMonth = endOfMonth(today);

  useEffect(() => {
    onSetBreadcrum([
      { label: 'Tour List', link: Routes.MANAGEMENT_TOUR_LIST },
      { label: 'Tour Detail' },
    ]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <FilterContextProvider
        key={'tour-filter-context'}
        filter={{ startDate: startOfCurrentMonth, endDate: endOfCurrentMonth }}
      >
        <ModuleContextProvider module={ScreenName.MANAGEMENT_TOUR_LIST}>
          <TourDetailPage />
        </ModuleContextProvider>
      </FilterContextProvider>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    props: {},
  };
});

export default Page;
