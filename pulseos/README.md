# ARIOMS Backend Architecture

This project now includes a production-ready serverless backend architecture for ARIOMS using Zoho Catalyst Functions.

## Structure

- catalyst/functions - serverless functions grouped by domain
- catalyst/shared - shared configuration, validation, utilities, logging, and error handling
- catalyst.json - deployment manifest for Catalyst functions

## Included modules

- Authentication: login, register, forgot-password
- Patients: list, get, create
- Appointments: list, create
- Prescriptions: create
- Reports: list
- Queue: list
- Notifications: list
- Analytics: summary

## Deployment notes

1. Deploy the functions with Zoho Catalyst.
2. Configure the environment variables in the Catalyst project settings.
3. Point the frontend API layer to the deployed function endpoints.

## Suggested environment variables

- ZC_APP_NAME
- ZC_ENV
- LOG_LEVEL
- DEFAULT_PAGE_SIZE
- MAX_PAGE_SIZE
- JWT_SECRET
