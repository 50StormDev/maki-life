export function firebaseConfig(env: Record<string, string | boolean | undefined>) {
  const apiKey = env.VITE_FIREBASE_API_KEY
  const authDomain = env.VITE_FIREBASE_AUTH_DOMAIN
  const projectId = env.VITE_FIREBASE_PROJECT_ID
  const appId = env.VITE_FIREBASE_APP_ID
  if ([apiKey, authDomain, projectId, appId].some((value) => typeof value !== 'string' || !value.trim())) return null
  return { apiKey: apiKey as string, authDomain: authDomain as string, projectId: projectId as string, appId: appId as string }
}
