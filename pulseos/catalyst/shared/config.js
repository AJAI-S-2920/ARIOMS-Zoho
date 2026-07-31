export const APP_CONFIG = {
  appName: process.env.ZC_APP_NAME || 'ARIOMS',
  env: process.env.ZC_ENV || 'development',
  logLevel: process.env.LOG_LEVEL || 'info',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  defaultPageSize: Number(process.env.DEFAULT_PAGE_SIZE || 20),
  maxPageSize: Number(process.env.MAX_PAGE_SIZE || 100),
};

export function getEnv(name, fallback = undefined) {
  return process.env[name] ?? fallback;
}
