export type LoginRequest = { email: string; password: string }
export type LoginResponse = { token: string }

export type SecurityLevel = 'high' | 'medium' | 'low'
export type Severity = SecurityLevel

export type Zone = { zoneId: string; name: string; securityLevel: SecurityLevel }

export type Site = {
  siteId: string
  name: string
  city: string
  country: string
  timezone: string
  zones: Zone[]
}

export type RangeRequest = { siteId: string; fromUtc: number; toUtc: number }

export type FootfallResponse = RangeRequest & { footfall: number }

export type DwellResponse = RangeRequest & { avgDwellMinutes: number; dwellRecords: number }

export type OccupancyBucket = { utc: number; local: string; avg: number }
export type OccupancyResponse = RangeRequest & { timezone: string; buckets: OccupancyBucket[] }

export type DemographicsBucket = { utc: number; local: string; male: number; female: number }
export type DemographicsResponse = RangeRequest & {
  timezone: string
  buckets: DemographicsBucket[]
}

export type EntryExitRequest = RangeRequest & { pageSize: number; pageNumber: number }

export type EntryExitRecord = {
  personId: string
  personName: string
  gender: 'male' | 'female'
  zoneId: string
  zoneName: string
  severity: Severity
  entryUtc: number
  entryLocal: string
  exitUtc: number | null
  exitLocal: string | null
  dwellMinutes: number | null
}

export type EntryExitResponse = RangeRequest & {
  totalRecords: number
  totalPages: number
  pageNumber: number
  pageSize: number
  records: EntryExitRecord[]
}

export type AlertEvent = {
  eventId: string
  ts: number
  direction: 'entry' | 'exit' | 'zone-exit'
  personName: string
  severity: Severity
  zoneId: string
  zoneName: string
  siteId: string
  siteName: string
}

export type LiveOccupancyEvent = {
  ts: number
  siteId: string
  siteOccupancy: number
  zoneId: string
  zoneOccupancy: number
  genderCount: { male: number; female: number }
}
