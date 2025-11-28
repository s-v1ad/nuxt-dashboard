type TNavItem = {
  title: string;
  routeName: ERouterNames;
  icon?: string;
};

const enum ERouterNames {
  HOME = 'index',
  USERS = 'users',
  PRODUCTS = 'products'
}

export const NAVIGATION: TNavItem[] = [
  { title: 'Home', routeName: ERouterNames.HOME, icon: 'IconHome' },
  { title: 'Users', routeName: ERouterNames.USERS, icon: 'IconUsers' },
  { title: 'Products', routeName: ERouterNames.PRODUCTS, icon: 'IconProducts' }
];
