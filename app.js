import express from 'express'

const app = express()

app.use(express.json())

app.get('/', (req, res)=>{
    res.status(200).json({
        message: 'Api conectada correctamente'
    })
})

app.use('/', (err, req, res, next)=>{
    res.status(err.status).json({
        success: false,
        message: err.message
    })
})


export default app