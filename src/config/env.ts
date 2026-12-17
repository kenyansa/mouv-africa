/**
 * The only place that reads `import.meta.env`.
 * Every value here ships to the browser, so none of them may be a secret.
 */
export const env = {
  coreApiUrl: import.meta.env.VITE_CORE_URL || 'https://app.mconnect.africa/core',

  /** Optional key for signed-out API calls. */
  coreApiKey: import.meta.env.VITE_SKEY || null,

  /** Firebase web API keys identify a project; they do not grant access to it. */
  firebaseApiKey:
    import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDJOxxdZLjMIzPhJPIhGtM6BQE0TQ53ZA0',
} as const;
