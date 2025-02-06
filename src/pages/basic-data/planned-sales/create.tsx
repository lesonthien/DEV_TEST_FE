import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import CreatePlannedPage from 'src/components/pages/basicData/planned/CreatePlanned';
import { Routes } from 'src/constants/route';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([
      { label: 'Planned Sales', link: Routes.BASIC_DATA_PLANED_SALE_CREATE },
      { label: 'Create' },
    ]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <ModuleContextProvider module={ScreenName.BASIC_DATA_PLAN}>
        <Box display='grid' justifyContent='center'>
          <Box width={600}>
            <CreatePlannedPage />
          </Box>
        </Box>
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
