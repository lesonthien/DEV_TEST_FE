import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import PermissionsPage from 'src/components/pages/systemSettings/permissions';
import { ScreenContextProvider } from 'src/components/pages/systemSettings/permissions/context/provider';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import MainLayout from 'src/layout/MainLayout/MainLayout';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([{ label: 'Permission Management' }]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <Box display='grid'>
        <ScreenContextProvider>
          <PermissionsPage />
        </ScreenContextProvider>
      </Box>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    props: {},
  };
});

Page.Layout = MainLayout;

export default Page;
