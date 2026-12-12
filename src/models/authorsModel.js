import pool from "../db/conectionDB.js"

export const getAllAuthors = async () => {
    const result = await pool.query('SELECT * FROM authors')
    return result.rows
}