import Keycloak from 'keycloak-js'
import { keycloakConfig } from './keycloak.config'

export const keycloak = new Keycloak(keycloakConfig)

export function getAccessToken(): string | undefined {
  return keycloak.token
}
