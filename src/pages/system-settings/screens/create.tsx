import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import CreateScreenPage from 'src/components/pages/systemSettings/screens/CreateScreenPage';
import { Routes } from 'src/constants/route';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ModulesName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([
      { label: 'List Screen', link: Routes.SYSTEM_SETTINGS_SCREENS },
      { label: 'Create' },
    ]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>

      <ModuleContextProvider module={ModulesName.SYSTEM_SETTINGS_SCREENS}>
        <Box display='grid' justifyContent='center'>
          <Box width={600}>
            <CreateScreenPage />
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
