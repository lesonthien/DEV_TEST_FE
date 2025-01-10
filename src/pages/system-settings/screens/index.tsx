import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import ListScreenPage from 'src/components/pages/systemSettings/screens/ListScreenPage';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ModulesName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([{ label: 'List Screen' }]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>

      <Box display='grid'>
        <ModuleContextProvider module={ModulesName.SYSTEM_SETTINGS_SCREENS}>
          <ListScreenPage />
        </ModuleContextProvider>
      </Box>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    props: {},
  };
});

export default Page;
