/**
 * Zoho Catalyst service configuration.
 * All values are sourced from environment variables — never hardcoded.
 *
 * Catalyst services used and why:
 *  - Authentication : Secure user login / signup with zero server maintenance
 *  - Data Store     : Normalized relational tables (Patients, Doctors, Appointments…)
 *  - Functions      : Business logic, queue engine, cron triggers
 *  - File Store     : Medical reports, prescriptions, profile photos (HIPAA-minded secure upload)
 *  - Cache          : Queue state, dashboard counters (sub-millisecond reads)
 *  - Search         : Full-text patient / doctor / appointment lookup via Catalyst Search
 *  - Notifications  : In-app + push notifications for appointment reminders, queue calls
 *  - Cron           : Daily reminder jobs, queue reset at midnight, report archival
 *  - Hosting        : Static React SPA deployment on Catalyst CDN
 */

const catalystConfig = {
  projectId:    import.meta.env.VITE_CATALYST_PROJECT_ID   || "",
  projectDomain:import.meta.env.VITE_CATALYST_PROJECT_DOMAIN || "",
  environment:  import.meta.env.VITE_APP_ENV               || "development",

  api: {
    baseUrl:    import.meta.env.VITE_API_BASE_URL           || "http://localhost:3000/api/v1",
    timeout:    15000,
  },

  fileStore: {
    folderId:   import.meta.env.VITE_CATALYST_FILESTORE_FOLDER_ID || "",
  },

  search: {
    indexName:  import.meta.env.VITE_CATALYST_SEARCH_INDEX   || "pulseos_search",
  },
};

export default catalystConfig;
