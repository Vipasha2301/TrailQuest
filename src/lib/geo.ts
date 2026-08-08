export interface GeoPoint {
  lat: number
  lng: number
  t: number
}

const EARTH_RADIUS_KM = 6371

export function haversineKm(a: GeoPoint, b: GeoPoint): number {
  const dLat = ((b.lat - a.lat) * Math.PI) / 180
  const dLng = ((b.lng - a.lng) * Math.PI) / 180
  const lat1 = (a.lat * Math.PI) / 180
  const lat2 = (b.lat * Math.PI) / 180

  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h))
}

export function totalPathDistanceKm(path: GeoPoint[]): number {
  let total = 0
  for (let i = 1; i < path.length; i++) {
    total += haversineKm(path[i - 1], path[i])
  }
  return total
}
