import { getBaseUrl } from "./environment.mobile";

export const environment = {
  production: false,
  serviceSehatiUrl: getBaseUrl() + ':5050/api/v1',
  servicePortalUrl: getBaseUrl() + ':5056/api/v1',
  serviceDwhUrl: getBaseUrl() + ':5051/api/v1',
  dpjlAuthority: 'https://keycloak.microvac.co.id/realms/djpl',  
  redirectUriAndroid: 'https://sehatiapp.microvac.co.id',
};
