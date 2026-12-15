import pool from "../db/conectionDB.js"

export const getAllpost = async () => {
    const result = await pool.query('SELECT * FROM posts')
    return result.rows
}

export const getPostByID = async(id)=>{
    const result = await pool.query('SELECT * FROM posts WHERE id = $1', [id])
    return result.rows[0];
}

export const updatePostByID = async({id, author_id, title, content, published})=>{
    const result = await pool.query('UPDATE posts SET author_id = $1, title = $2, content = $3, published = $4 WHERE id=$5 RETURNING *', [author_id, title, content, published, id])
    return result.rows[0];
}

export const createNewPost = async({author_id, title, content, published})=>{
    const result = await pool.query('INSERT INTO posts (author_id, title, content, published) VALUES($1, $2, $3, $4) RETURNING *', [author_id, title, content, published])
    return result.rows[0];
}

export const deletePostByID = async(id)=>{
    const result = await pool.query('DELETE FROM posts WHERE id=$1 RETURNING *', [id])
    return result.rows[0];
}