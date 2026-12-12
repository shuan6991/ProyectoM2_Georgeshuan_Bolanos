import 'dotenv/config'
import app from '../app'
import pool from './config/conectionDB'


const PORT = process.env.PORT


const conection = async()=>{

    try{
        await pool.query('SELECT 1')
        console.log('Base de datos conectada correctamente')

        app.listen(PORT, ()=>{
            console.log(`El server esta escuchando por el puerto ${PORT}`)
        })

    }catch(error){

    }

   
}