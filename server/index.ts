import express, { Request, Response } from 'express'
import cors from 'cors'
import { LUCID_MODELS } from './data/models'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

// In-memory reservations store
const reservations: Array<{
  id: string
  name: string
  email: string
  phone: string
  modelId: string
  exteriorColor: string
  interiorColor: string
  estimatedDelivery: string
  depositAmount: number
  createdAt: string
}> = []

// Root handler
app.get('/', (req: Request, res: Response) => {
  res.send(`
    <html>
      <body style="font-family: system-ui, sans-serif; background: #09090b; color: #fff; padding: 40px;">
        <h1 style="color: #38bdf8;">Lucid Motors REST API Backend</h1>
        <p>The Express API is running on port 3001.</p>
        <p>🌐 <strong>View the website UI here:</strong> <a href="http://localhost:5173" style="color: #f59e0b;">http://localhost:5173</a></p>
        <hr style="border-color: #27272a; margin: 20px 0;" />
        <h3>API Endpoints:</h3>
        <ul>
          <li><a href="/api/models" style="color: #38bdf8;">GET /api/models</a></li>
          <li><a href="/api/stats" style="color: #38bdf8;">GET /api/stats</a></li>
        </ul>
      </body>
    </html>
  `)
})

// 1. GET /api/models - List all models
app.get('/api/models', (req: Request, res: Response) => {
  res.json({
    success: true,
    count: LUCID_MODELS.length,
    data: LUCID_MODELS
  })
})

// 2. GET /api/models/:id - Get specific model
app.get('/api/models/:id', (req: Request, res: Response) => {
  const model = LUCID_MODELS.find(m => m.id === req.params.id)
  if (!model) {
    return res.status(404).json({ success: false, error: 'Model not found' })
  }
  res.json({ success: true, data: model })
})

// 3. POST /api/calculate-range - Real-time range estimation algorithm
app.post('/api/calculate-range', (req: Request, res: Response) => {
  const { modelId, speed = 65, temperature = 70, wheelSize = 19, acOn = true } = req.body

  const model = LUCID_MODELS.find(m => m.id === modelId) || LUCID_MODELS[0]
  let baseRange = model.epaRange

  // Speed impact: Speed > 65 mph degrades range exponentially
  if (speed > 65) {
    baseRange -= (speed - 65) * 4.2
  } else if (speed < 55) {
    baseRange += (55 - speed) * 1.5
  }

  // Temperature impact: Cold weather (<65F) or hot (>85F) reduces efficiency
  if (temperature < 65) {
    baseRange -= (65 - temperature) * 2.1
  } else if (temperature > 85) {
    baseRange -= (temperature - 85) * 1.4
  }

  // Wheel size impact: 21 inch wheels use ~4% more power than 19 inch
  if (wheelSize > 19) {
    baseRange -= (wheelSize - 19) * 12
  }

  // AC / Heating impact
  if (acOn) {
    baseRange -= 18
  }

  const calculatedRange = Math.max(150, Math.round(baseRange))
  const efficiencyMilesPerKWh = (calculatedRange / 118).toFixed(2)

  res.json({
    success: true,
    data: {
      modelId: model.id,
      modelName: model.name,
      baseEpaRange: model.epaRange,
      calculatedRange,
      efficiencyMilesPerKWh,
      inputs: { speed, temperature, wheelSize, acOn }
    }
  })
})

// 4. POST /api/reserve - Test Drive & Deposit Reservation Endpoint
app.post('/api/reserve', (req: Request, res: Response) => {
  const { name, email, phone, modelId, exteriorColor, interiorColor } = req.body

  if (!name || !email || !modelId) {
    return res.status(400).json({ success: false, error: 'Name, email, and modelId are required' })
  }

  const reservation = {
    id: `LUCID-${Math.floor(100000 + Math.random() * 900000)}`,
    name,
    email,
    phone: phone || 'N/A',
    modelId,
    exteriorColor: exteriorColor || 'Default Paint',
    interiorColor: interiorColor || 'Default Interior',
    estimatedDelivery: 'Q4 2026',
    depositAmount: 1000,
    createdAt: new Date().toISOString()
  }

  reservations.push(reservation)

  res.status(201).json({
    success: true,
    message: 'Reservation submitted successfully!',
    data: reservation
  })
})

// 5. GET /api/stats - Telemetry overview
app.get('/api/stats', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: {
      totalFleetMiles: "128,450,910 mi",
      superchargersActive: "15,400+",
      carbonOffsetTons: "45,200 metric tons",
      reservationsActive: reservations.length + 1420
    }
  })
})

app.listen(PORT, () => {
  console.log(`Lucid REST API Backend running on http://localhost:${PORT}`)
})
