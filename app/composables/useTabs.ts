import type { ITab } from '~/types/tabs';

type ITabsOptions = {
  defaultTab?: boolean;
  updateRoute?: boolean;
};

export function useTabs(list: ITab[], options: ITabsOptions = {}) {
  // Utils
  const router = useRouter();
  const route = useRoute();

  const activeTab = ref<string>(route.query.tab as string);

  // Init
  if (options.defaultTab) activeTab.value = list[0]?.id || '';

  function onChangeTab(tab: ITab) {
    if (options.updateRoute) router.replace({ query: { ...route.query, tab: tab.id } });
    activeTab.value = tab.id;
  }

  return {
    activeTab,
    onChangeTab
  };
}
