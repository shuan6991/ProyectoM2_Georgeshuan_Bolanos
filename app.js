import express from 'express'

const app = express()

app.use(express.json())

app.get('/', (req, res)=>{
    res.status(200).json({
        message: 'Api conectada correctamente'
    })
})

app.use('/', (err, req, res, next)=>{
    res.status(500).json({
        success: false,
        message: 'Ocurrio un error '
    })
})


export default app