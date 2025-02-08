import { Paper } from '@mui/material';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import useTranslation from 'next-translate/useTranslation';
import * as React from 'react';
import { Icon } from 'src/components/icons';
import { Routes } from 'src/constants/route';
import { DataContextProvider } from 'src/context/dataContext/provider';
import { FilterContextProvider } from 'src/context/filterContext/provider';
import { useCollapsible } from 'src/context/layoutContext/hooksContext';
import { LayoutContextProvider } from 'src/context/layoutContext/provider';
import { usePermissionContext } from 'src/context/permissionContext/hooksContext';
import { PermissionContextProvider } from 'src/context/permissionContext/provider';
import { ProfileContextProvider } from 'src/context/profileContext/provider';
import { ScreenName, UserRole } from 'src/types/user';

import Header from './header/header';
import { DrawerItemProps } from './navigation/components/drawerItem/types';
import Navigation from './navigation/navigation';

interface Props {
  window?: () => Window;
  children: React.ReactNode;
}

function ResponsiveDrawer(props: Props) {
  const { t } = useTranslation('common');
  const collapsible = useCollapsible();
  const drawerWidth = collapsible ? 110 : 260;
  const { permissions, role } = usePermissionContext();

  let drawerItems: DrawerItemProps[] = [
    {
      icon: <Icon name='home' />,
      route: Routes.HOME,
      title: t('menu.dashboard'),
      subItems: [],
      module: ScreenName.DASHBOARD_PAGE,
      isMenu: true,
    },

    {
      showDivider: true,
      icon: <Icon name='settings' />,
      title: t('menu.system_setting'),
      route: Routes.SYSTEM_SETTINGS,
      subItems: [
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_ROLES,
          title: t('menu.roles'),
          module: ScreenName.SYSTEM_SETTINGS_ROLES,
        },
        // {
        //   icon: <Icon name='account' />,
        //   route: Routes.SYSTEM_SETTINGS_ROLE_USERS,
        //   title: t('menu.role_users'),
        //   module: ScreenName.SYSTEM_SETTINGS_ROLE_USERS,
        // },
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_USERS,
          title: t('menu.users'),
          module: ScreenName.SYSTEM_SETTINGS_USERS,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_PERMISSIONS,
          title: t('menu.permissions'),
          module: ScreenName.SYSTEM_SETTINGS_PERMISSIONS,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_COMPANYS,
          title: t('menu.company_list'),
          module: ScreenName.SYSTEM_SETTINGS_LIST_COMPANYS,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_SCREENS,
          title: t('menu.screen_list'),
          module: ScreenName.SYSTEM_SETTINGS_SCREENS,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.SYSTEM_SETTINGS_LOGS,
          title: t('menu.logs'),
          module: ScreenName.SYSTEM_SETTINGS_LOGS,
        },
      ],
      module: ScreenName.SYSTEM_SETTINGS,
    },
    {
      showDivider: true,
      icon: <Icon name='settings' />,
      route: Routes.BASIC_DATA,
      title: t('menu.basic_data'),
      subItems: [
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_COUNTRY,
          title: t('menu.Country'),
          module: ScreenName.BASIC_DATA_COUNTRY,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_DEPARTMENT,
          title: t('menu.department'),
          module: ScreenName.BASIC_DATA_DEPARTMENT,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_BANK,
          title: t('menu.bank'),
          module: ScreenName.BASIC_DATA_BANK,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_MARKET,
          title: t('menu.regional_market'),
          module: ScreenName.BASIC_DATA_MARKET,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_GIFT,
          title: t('menu.gift'),
          module: ScreenName.BASIC_DATA_GIFT,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_SOURCE,
          module: ScreenName.BASIC_DATA_CUSTOMER_SOURCE,
          title: t('menu.customer_source'),
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_PLANED_SALE,
          title: t('menu.planned_sales'),
          module: ScreenName.BASIC_DATA_PLAN,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.BASIC_DATA_DESTICATION_ROUTE,
          module: ScreenName.BASIC_DATA_DESTINATION_ROUTE,
          title: t('menu.destination_route'),
        },
      ],
      module: ScreenName.BASIC_DATA,
    },
    {
      showDivider: true,
      icon: <Icon name='settings' />,
      title: t('Manage Tour'),
      route: Routes.MANAGEMENT_TOUR,
      subItems: [
        {
          icon: <Icon name='account' />,
          route: Routes.MANAGEMENT_TOUR_LIST,
          title: t('Tour List'),
          module: ScreenName.MANAGEMENT_TOUR_LIST,
        },
        {
          icon: <Icon name='account' />,
          route: Routes.MANAGEMENT_TOUR_BANK_PAYMENT_INFORMATION,
          title: t('Bank Payment'),
          module: ScreenName.MANAGEMENT_TOUR_BANK_PAYMENT_INFORMATION,
        },
      ],
      module: ScreenName.BASIC_DATA,
    },
  ];

  drawerItems =
    role === UserRole.SUPER_ADMIN
      ? drawerItems
      : drawerItems
          .map((item) => {
            if (item.subItems && item.subItems.length > 0) {
              const filteredSubItems = item.subItems.filter((subItem) =>
                permissions?.some(
                  (permission) =>
                    permission.module === subItem.module && permission.actions.length > 0,
                ),
              );
              return {
                ...item,
                subItems: filteredSubItems,
              };
            }

            const hasPermission = permissions?.some(
              (permission) => permission.module === item.module && permission.actions.length > 0,
            );

            return hasPermission ? item : null;
          })
          .filter((item) => item !== null);

  const { children } = props;

  return (
    <Box sx={{ display: 'flex' }}>
      <Box
        position='fixed'
        sx={{
          left: 0,
          width: { sm: `calc(100% - ${drawerWidth + 32}px)` },
          transition: 'width 0.3s ease-in-out, margin-left 0.3s ease-in-out',
          transform: 'translate3d(0, 0, 0)',
          ml: { sm: `${drawerWidth + 16}px` },
          background: '#eaeff1',
          zIndex: 1000,
        }}
      >
        <Box
          mt={2}
          sx={{
            backgroundColor: (theme) => theme.palette.common.white,
          }}
          component={Paper}
        >
          <Header />
        </Box>
      </Box>

      <Box
        component='nav'
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label='mailbox folders'
      >
        <Drawer
          variant='permanent'
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
          open
        >
          <Navigation drawerItems={drawerItems} />
        </Drawer>
      </Box>
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          px: 2,
          pb: 1,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          background: '#eaeff1',
          minHeight: '100vh',
        }}
      >
        <Toolbar />
        <Box mt={5}>{children}</Box>
      </Box>
    </Box>
  );
}

const MainLayoutContainer = (props: Props) => {
  return (
    <PermissionContextProvider>
      <FilterContextProvider>
        <DataContextProvider>
          <ProfileContextProvider>
            <LayoutContextProvider>
              <ResponsiveDrawer {...props} />
            </LayoutContextProvider>
          </ProfileContextProvider>
        </DataContextProvider>
      </FilterContextProvider>
    </PermissionContextProvider>
  );
};

export default MainLayoutContainer;
