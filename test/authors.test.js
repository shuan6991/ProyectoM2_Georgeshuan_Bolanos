import { describe, test, expect } from "vitest";
import request from "supertest";
import app from '../app.js'


describe('GET /authors', () => {
    test("devolver la lista de autores", async () => {
        const response = await request(app).get("/authors")
        expect(response.statusCode).toBe(200)
    })
})

describe('GET /authors/:id', () => {
    test("devolver la lista de autores", async () => {
        const response = await request(app).get("/authors/1")

        expect(response.statusCode).toBe(200)
        expect(response.body.data).toHaveProperty("id", 1)
        expect(response.body.data).toHaveProperty("name")
        expect(response.body.data).toHaveProperty("email")
    })

    test('devuelve 404 de usuario inexistente', async () => {
        const response = await request(app).get("/authors/999")

        expect(response.statusCode).toBe(404)
        expect(response.body).toHaveProperty("message")
        expect(response.body.message).toContain("No se encontro el autor")
    })
})

describe('POST /authors', () => {   
    test("crear un nuevo autor", async () => {
        const newAuthor = {name: "John Doe", email: "shuan.doe@example.com" };

        const response = await request(app).post("/authors").send(newAuthor);

        expect(response.statusCode).toBe(201);
        expect(response.body.data).toHaveProperty("id");
        expect(response.body.data).toHaveProperty("name", newAuthor.name);
        expect(response.body.data).toHaveProperty("email", newAuthor.email);
    });

    test("crear un nuevo autor con email invalido", async () => {
        const newAuthor = {name: "carla sanchez", email: "carla.doeexample.com" };

        const response = await request(app).post("/authors").send(newAuthor);
        expect(response.statusCode).toBe(400);
        expect(response.body).toHaveProperty("message");
    });
}); 