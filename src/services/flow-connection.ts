import httpRequest from "@/lib/axios"

export type FlowConnectionStatus =
  | "DISCONNECTED"
  | "CONNECTING"
  | "CONNECTED"
  | "REQUIRES_2FA"
  | "FAILED"

export type FlowConnection = {
  id: string
  email: string
  status: FlowConnectionStatus
  hasStorageState: boolean
  connectedAt: string | null
  lastError: string | null
  lastDebugScreenshotKey: string | null
  updatedAt: string | null
  loginOutput: "profile" | "storage-state"
  generationSession: "profile" | "storage-state"
  logoutTarget: "profile" | "storage-state"
}

export const FLOW_CONNECTIONS_QUERY_KEY = ["flow-connections"] as const

export function openFlowDebugBrowser(connectionId?: string) {
  return httpRequest.post("/flow-connections/dev/browser", {
    connectionId,
  }) as unknown as Promise<{
    cdp: string
    webSocket: string
    profile: string | null
  }>
}

export function getFlowConnections() {
  return httpRequest.get(
    "/flow-connections"
  ) as unknown as Promise<FlowConnection[]>
}

export function loginFlow(email: string, password: string) {
  return httpRequest.post("/flow-connections/login", {
    email,
    password,
  }) as unknown as Promise<FlowConnection>
}

export function logoutFlow(flowConnectionId: string) {
  return httpRequest.post(
    `/flow-connections/${flowConnectionId}/logout`
  ) as unknown as Promise<FlowConnection>
}

export function deleteFlow(flowConnectionId: string) {
  return httpRequest.delete(
    `/flow-connections/${flowConnectionId}`
  ) as unknown as Promise<{ id: string }>
}
