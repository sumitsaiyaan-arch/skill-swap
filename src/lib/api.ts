export interface VehicleModel {
  id: string
  name: string
  subtitle: string
  tagline: string
  basePrice: number
  hp: number
  acceleration: string
  topSpeed: string
  epaRange: number
  chargingRate: string
  drivetrain: string
  image: string
  description: string
  exteriorPaints: Array<{
    id: string
    name: string
    colorHex: string
    priceDelta: number
    image: string
  }>
  wheels: Array<{
    id: string
    name: string
    size: string
    priceDelta: number
    rangeImpact: number
  }>
  interiors: Array<{
    id: string
    name: string
    description: string
    colorHex: string
    priceDelta: number
  }>
  features: string[]
}

export interface ReservationPayload {
  name: string
  email: string
  phone?: string
  modelId: string
  exteriorColor?: string
  interiorColor?: string
}

export interface ReservationResult {
  id: string
  name: string
  email: string
  modelId: string
  estimatedDelivery: string
  depositAmount: number
  createdAt: string
}

const API_BASE = 'http://localhost:3001/api'

export async function fetchModels(): Promise<VehicleModel[]> {
  try {
    const res = await fetch(`${API_BASE}/models`)
    const data = await res.json()
    return data.data
  } catch (err) {
    console.error('Failed to fetch models from API, using fallback data', err)
    return []
  }
}

export async function calculateRange(payload: {
  modelId: string
  speed: number
  temperature: number
  wheelSize: number
  acOn: boolean
}) {
  try {
    const res = await fetch(`${API_BASE}/calculate-range`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    return data.data
  } catch (err) {
    console.error('Failed to calculate range from API', err)
    return {
      calculatedRange: 420,
      efficiencyMilesPerKWh: "3.55",
      modelName: "Lucid Air"
    }
  }
}

export async function submitReservation(payload: ReservationPayload): Promise<ReservationResult | null> {
  try {
    const res = await fetch(`${API_BASE}/reserve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
    const data = await res.json()
    return data.data
  } catch (err) {
    console.error('Failed to submit reservation', err)
    return null
  }
}

export async function fetchTelemetryStats() {
  try {
    const res = await fetch(`${API_BASE}/stats`)
    const data = await res.json()
    return data.data
  } catch (err) {
    return {
      totalFleetMiles: "128,450,910 mi",
      superchargersActive: "15,400+",
      carbonOffsetTons: "45,200 metric tons",
      reservationsActive: 1424
    }
  }
}
