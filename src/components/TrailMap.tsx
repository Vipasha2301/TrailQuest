import { useEffect, useRef } from 'react'
import * as maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import type { GeoPoint } from '../lib/geo'

// OSM raster tiles, no key needed. Attribution is legally required (spec §2).
const OSM_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors',
    },
  },
  layers: [{ id: 'osm', type: 'raster', source: 'osm' }],
}

export default function TrailMap({ path, treasureBoxes }: {
  path: GeoPoint[]
  treasureBoxes?: Array<{ id: string; lat: number; lng: number }>
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const markersRef = useRef<maplibregl.Marker[]>([])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const center: [number, number] = path.length ? [path[path.length - 1].lng, path[path.length - 1].lat] : [10.19, 56.13]
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OSM_STYLE,
      center,
      zoom: 15,
    })
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right')
    map.on('load', () => {
      map.addSource('trail-path', {
        type: 'geojson',
        data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [] } },
      })
      map.addLayer({
        id: 'trail-path-line',
        type: 'line',
        source: 'trail-path',
        paint: { 'line-color': '#2f6b4f', 'line-width': 4 },
      })
    })
    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const coords = path.map((p) => [p.lng, p.lat])
    const src = map.getSource('trail-path') as maplibregl.GeoJSONSource | undefined
    if (src) {
      src.setData({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } })
    }
    if (path.length) {
      map.easeTo({ center: [path[path.length - 1].lng, path[path.length - 1].lat], duration: 500 })
    }
  }, [path])

  useEffect(() => {
    const map = mapRef.current
    if (!map || !treasureBoxes) return
    markersRef.current.forEach((m) => m.remove())
    markersRef.current = treasureBoxes.map((t) =>
      new maplibregl.Marker({ color: '#f2c14e' }).setLngLat([t.lng, t.lat]).setPopup(new maplibregl.Popup().setText('📦 treasure box')).addTo(map),
    )
  }, [treasureBoxes])

  return (
    <div className="relative h-64 w-full overflow-hidden rounded-xl">
      <div ref={containerRef} className="h-full w-full" />
      <span className="absolute bottom-0 right-0 bg-white/80 px-1 text-[9px] text-black">
        © OpenStreetMap contributors
      </span>
    </div>
  )
}
