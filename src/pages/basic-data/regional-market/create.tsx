import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import CreateMarketPage from 'src/components/pages/basicData/market/CreateMarket';
import { Routes } from 'src/constants/route';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([
      { label: 'Regional market', link: Routes.BASIC_DATA_MARKET_CREATE },
      { label: 'Create' },
    ]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <ModuleContextProvider module={ScreenName.BASIC_DATA_MARKET}>
        <Box display='grid' justifyContent='center'>
          <Box width={600}>
            <CreateMarketPage />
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
