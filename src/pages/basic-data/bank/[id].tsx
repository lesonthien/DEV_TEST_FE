import { Box } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import Head from 'next/head';
import { useParams } from 'next/navigation';
import { serverSideAuthentication } from 'src/auth/session';
import SpinnerCenter from 'src/components/material/Spinner/SpinnerCenter';
import UpdateBankPage from 'src/components/pages/basicData/bank/UpdateBank';
import { ModuleContextProvider } from 'src/context/moduleContext/provider';
import useBankDetail from 'src/services/basicData/bank/getBankDetail';
import { ScreenName } from 'src/types/user';

const Page = () => {
  const { t } = useTranslation('home');
  const params = useParams<{ id: string }>();

  const { data } = useBankDetail({ id: params.id });

  if (!data) {
    return <SpinnerCenter />;
  }

  return (
    <>
      <Head>
        <title>{t('title')}</title>
      </Head>
      <ModuleContextProvider module={ScreenName.BASIC_DATA_BANK}>
        <Box display='grid' justifyContent='center'>
          <Box width={600}>
            <UpdateBankPage data={data} />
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
