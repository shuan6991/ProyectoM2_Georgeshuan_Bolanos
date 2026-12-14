import pool from "../db/conectionDB.js"

export const getAllAuthors = async () => {
    const result = await pool.query('SELECT * FROM authors')
    return result.rows
}

export const getAuthorByID = async(id)=>{
    const result = await pool.query('SELECT * FROM authors WHERE id = $1', [id])
    return result.rows[0];
}