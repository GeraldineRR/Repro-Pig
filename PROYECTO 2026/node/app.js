import express from 'express'
import cors from 'cors'
import db from './database/db.js'
import colectaRoutes from './routes/colectaRoutes.js'
import inseminacionRoutes from './routes/inseminacionRoutes.js'
import montaRoutes from './routes/MontaRoutes.js'
import dotenv from 'dotenv'
import colectaModel from './models/colectaModel.js'
//import PorcinoModel from './models/porcinoModel.js'

// Cargar variables de entorno
dotenv.config()

const app = express()

// Middlewares
app.use(express.json()) // para leer JSON en req.body
app.use(cors())         // habilitar CORS

// Conexión a la base de datos
try {
  await db.authenticate()
  console.log('Conexión a la base de datos exitosa')
} catch (error) {
  console.error('Error al conectar a la base de datos:', error)
  process.exit(1) // Finaliza la app si no conecta
}

app.get('/', (req, res) => {
  res.send('Bienvenido a la API de Repropig')
})
// definir relaciones entre modelos
// colectaModel.belongsTo(PorcinoModel, {foreignKey: 'Id_Porcino',as: 'porcino'})

// PorcinoModel.hasMany(colectaModel, {foreignKey: 'Id_Porcino',as: 'colectas'})
 
// Rutas
app.use('/api/colecta', colectaRoutes)
app.use('/api/inseminacion', inseminacionRoutes)
app.use('/api/montas', montaRoutes)



// Servidor
const PORT = process.env.PORT || 8000

app.listen(PORT, () => {
  console.log(`Server up running in http://localhost:${PORT}`)
})


export default app
