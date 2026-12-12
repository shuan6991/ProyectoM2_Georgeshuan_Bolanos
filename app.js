import express from 'express'
import router from './src/routes/indexRoutes.js'

const app = express()

app.use(express.json())

app.get('/healt', (req, res) => {
    res.status(200).json({
        message: 'Api conectada correctamente'
    })
})


app.use('/', router)

app.use((err, req, res, next) => {

    const status = err.status || 500;
    const message = err.message || "Error interno del servidor";

    res.status(status).json({
        success: false,
        message
    })
})


export default app