import { describe, test, expect } from "vitest";
import request from "supertest";
import app from '../app.js'




describe('GET /posts', () => {
    test("devolver la lista de posts", async () => {
        const response = await request(app).get("/posts")
        expect(response.statusCode).toBe(200)
    })
})

describe('GET /posts/:id', () => {
    test("devolver posts por id", async () => {
        const post = await createTestPost();
        const response = await request(app).get(`/posts/1`)

        expect(response.statusCode).toBe(200)
        expect(response.body.data).toHaveProperty("id", post.id)
        expect(response.body.data).toHaveProperty("author_id")
        expect(response.body.data).toHaveProperty("title")
        expect(response.body.data).toHaveProperty("content")
        expect(response.body.data).toHaveProperty("published")
    })

    test('devuelve 404 de post inexistente', async () => {
        
        const response = await request(app).get(`/posts/999`)

        expect(response.statusCode).toBe(404)
        expect(response.body).toHaveProperty("message")
        expect(response.body.message).toContain("No se encontro el post")
    })
})

describe('POST /posts', () => {
    test("crear un nuevo post", async () => {
        const newPost = { author_id: 1, title: "las noches en san andres", content: "Las noches en san andres son frias", published: true };

        const response = await request(app).post("/posts").send(newPost);

        expect(response.statusCode).toBe(201);
        expect(response.body.data).toHaveProperty("id");
        expect(response.body.data).toHaveProperty("author_id", newPost.author_id);
        expect(response.body.data).toHaveProperty("title", newPost.title);
        expect(response.body.data).toHaveProperty("content", newPost.content);
        expect(response.body.data).toHaveProperty("published", newPost.published);

    });

    test("crear un nuevo post con author id invalido", async () => {
        const newPost = { author_id: 'hola', title: "las noches en san andres", content: "Las noches en san andres son frias", published: true };

        const response = await request(app).post("/posts").send(newPost);
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty("message");
    });

    test("crear un nuevo post con title invalido", async () => {
        const newPost = { author_id: 1, title: "", content: "Las noches en san andres son frias", published: true };

        const response = await request(app).post("/posts").send(newPost);
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty("message");
    });
});

describe('PUT /posts/:id', () => {
    test("actualizar un post existente", async () => {
        const post = await createTestPost();
        const updatedPost = { author_id: post.author_id, title: "Las noches en santa marta", content: "Las noches en santa marta son calientes", published: true };

        const response = await request(app).put(`/posts/1`).send(updatedPost);

        expect(response.statusCode).toBe(200);
        expect(response.body.data).toHaveProperty("id", post.id);
        expect(response.body.data).toHaveProperty("author_id", updatedPost.author_id);
        expect(response.body.data).toHaveProperty("title", updatedPost.title);
        expect(response.body.data).toHaveProperty("content", updatedPost.content);
        expect(response.body.data).toHaveProperty("published", updatedPost.published);
    });


    test("actualizar un post no existente", async () => {
        const updatedPost = { author_id: 1, title: "Post actualizado", content: "Contenido actualizado", published: true };
       

        const response = await request(app).put(`/posts/999`).send(updatedPost);

        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty("message")
        expect(response.body.message).toContain("No se encontro el post")

    });
});

describe('DELETE /posts/:id', () => {
    test("Eliminar un post existente", async () => {
        const post = await createTestPost();
        const response = await request(app).delete(`/posts/1`)

        expect(response.statusCode).toBe(200);
        expect(response.body.data).toHaveProperty("id", post.id);
        
    });


    test("eliminar un post no existente", async () => {
    
        const response = await request(app).delete(`/posts/999`);

        expect(response.statusCode).toBe(404);
        expect(response.body).toHaveProperty("message")
        expect(response.body.message).toContain("No se encontro el post")

    });
});