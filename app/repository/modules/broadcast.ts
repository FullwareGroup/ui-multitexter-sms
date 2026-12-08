import type { HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type { BroadcastRes } from '~/types/broadcast'

const versionParams = (version?: string) =>
  version ? { params: { v: version } } : undefined

export const BroadcastApi = (http: HttpClient) => ({
  fetchBroadcastForLoggedInUsers: (version?: string) =>
    http.get<BroadcastRes>(
      apiRoutes.broadcast.loggedInUsers,
      versionParams(version),
    ),
  fetchBroadcastForLoggedOutUsers: (version?: string) =>
    http.get<BroadcastRes>(
      apiRoutes.broadcast.loggedOutUsers,
      versionParams(version),
    ),
})
