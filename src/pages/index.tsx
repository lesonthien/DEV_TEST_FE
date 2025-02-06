import Head from 'next/head';
import { serverSideAuthentication } from 'src/auth/session';
import MainLayout from 'src/layout/MainLayout/MainLayout';

const Dashboard = () => {
  return (
    <>
      <Head>
        <title></title>
      </Head>
    </>
  );
};

export const getServerSideProps = serverSideAuthentication(async () => {
  return {
    redirect: {
      destination: '/dashboard',
      permanent: true,
    },
  };
});

Dashboard.Layout = MainLayout;

export default Dashboard;
