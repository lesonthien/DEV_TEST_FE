import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import DashboardPage from 'src/components/pages/dashboard';
import { Routes } from 'src/constants/route';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { useAPIModuleContext } from 'src/context/moduleContext/provider';
import MainLayout from 'src/layout/MainLayout/MainLayout';
import { ScreenName } from 'src/types/user';

const Dashboard = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();
  const { onSetModuleName } = useAPIModuleContext();

  useEffect(() => {
    onSetBreadcrum([{ label: 'Dashboard', link: Routes.HOME }]);
    onSetModuleName(ScreenName.DASHBOARD_PAGE);
  }, [onSetBreadcrum, onSetModuleName]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <Box display='grid'>
        <DashboardPage />
      </Box>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    props: {},
  };
});

Dashboard.Layout = MainLayout;

export default Dashboard;
