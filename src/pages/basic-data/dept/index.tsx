import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useEffect } from 'react';
import { serverSideAuthentication } from 'src/auth/session';
import ListDepartmentPage from 'src/components/pages/basicData/department/ListDepartmentPage';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([{ label: 'Basic Data - Department' }]);
  }, [onSetBreadcrum]);

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>

      <ModuleContextProvider module={ScreenName.BASIC_DATA_DEPARTMENT}>
        <Box display='grid'>
          <ListDepartmentPage />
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
