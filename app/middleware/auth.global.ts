export default defineNuxtRouteMiddleware(to => {
  const { accessToken } = useAuthStore();

  const isAuthPage = to.name === 'auth';

  // If user is authenticated and tries to go to auth page
  if (accessToken && isAuthPage) {
    return navigateTo('/');
  }

  // If user is not authenticated and tries to go to non-auth page
  if (!accessToken && !isAuthPage) {
    return navigateTo({ name: 'auth', query: { redirect: to.fullPath } });
  }

  return true;
});
