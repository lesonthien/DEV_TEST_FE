import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import CreateNewCompanyPage from 'src/components/pages/systemSettings/companys/CreateCompanyPage';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import MainLayout from 'src/layout/MainLayout/MainLayout';
import { ScreenName } from 'src/types/user';

const CreateNewCompany = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([{ label: 'Create New Company' }]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <ModuleContextProvider module={ScreenName.SYSTEM_SETTINGS_LIST_COMPANYS}>
        <Box display='grid'>
          <CreateNewCompanyPage />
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

CreateNewCompany.Layout = MainLayout;

export default CreateNewCompany;
