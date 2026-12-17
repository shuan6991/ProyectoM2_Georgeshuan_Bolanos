// import { describe, test, expect } from "vitest";
// import request from "supertest";
// import app from '../app.js'


// describe('GET /authors', () => {
//     test("devolver la lista de autores", async () => {
//         const response = await request(app).get("/authors")
//         expect(response.statusCode).toBe(200)
//     })
// })

// describe('GET /authors/:id', () => {
//     test("devolver autor por id", async () => {
//         const response = await request(app).get("/authors/4")

//         expect(response.statusCode).toBe(200)
//         expect(response.body.data).toHaveProperty("id", 4)
//         expect(response.body.data).toHaveProperty("name")
//         expect(response.body.data).toHaveProperty("email")
//     })

//     test('devuelve 404 de usuario inexistente', async () => {
//         const response = await request(app).get("/authors/999")

//         expect(response.statusCode).toBe(404)
//         expect(response.body).toHaveProperty("message")
//         expect(response.body.message).toContain("No se encontro el autor")
//     })
// })

// describe('POST /authors', () => {   
//     test("crear un nuevo autor", async () => {
//         const newAuthor = {name: "Shuan Ramirez", email: "shuan.doe@example.com" };

//         const response = await request(app).post("/authors").send(newAuthor);

//         expect(response.statusCode).toBe(201);
//         expect(response.body.data).toHaveProperty("id");
//         expect(response.body.data).toHaveProperty("name", newAuthor.name);
//         expect(response.body.data).toHaveProperty("email", newAuthor.email);
//     });

//     test("crear un nuevo autor con email invalido", async () => {
//         const newAuthor = {name: "carla sanchez", email: "carla.doeexample.com" };

//         const response = await request(app).post("/authors").send(newAuthor);
//         expect(response.statusCode).toBe(400);
//         expect(response.body).toHaveProperty("message");
//     });
    
//     test("crear un nuevo autor con nombre invalido", async () => {
//         const newAuthor = {name: "", email: "carla.sanchez@example.com" };

//         const response = await request(app).post("/authors").send(newAuthor);
//         expect(response.statusCode).toBe(400);
//         expect(response.body).toHaveProperty("message");
//     });
// }); 

// describe('PUT /authors/:id', () => {
//     test("actualizar un autor existente", async () => {
//         const updatedAuthor = {name: "Shuan Ramirez solorzano", email: "shuan.updated@example.com", bio: 'Nacio en 1996, ingeniero en sistemas...' };

//         const response = await request(app).put("/authors/4").send(updatedAuthor);

//         expect(response.statusCode).toBe(200);
//         expect(response.body.data).toHaveProperty("id", 4);
//         expect(response.body.data).toHaveProperty("name", updatedAuthor.name);
//         expect(response.body.data).toHaveProperty("email", updatedAuthor.email);
//     });


//        test("actualizar un autor no existente", async () => {
//         const updatedAuthor = {name: "Shuan Ramirez solorzano", email: "shuan.updated@example.com", bio: 'Nacio en 1996, ingeniero en sistemas...' };

//         const response = await request(app).put("/authors/999").send(updatedAuthor);

//         expect(response.statusCode).toBe(404);
//         expect(response.body).toHaveProperty("message")
//         expect(response.body.message).toContain("No se encontro el autor")
  
//     });
// });

// describe('DELETE /authors/:id', () => {
//     test("Eliminar un autor existente", async () => {       

//         const response = await request(app).delete("/authors/4")

//         expect(response.statusCode).toBe(200);
//         expect(response.body.data).toHaveProperty("id", 4);
//         expect(response.body.data).toHaveProperty("name");
//         expect(response.body.data).toHaveProperty("email");
//     });


//        test("eliminar un autor no existente", async () => {
        
//         const response = await request(app).delete("/authors/999");

//         expect(response.statusCode).toBe(404);
//         expect(response.body).toHaveProperty("message")
//         expect(response.body.message).toContain("No se encontro el autor")
  
//     });
// });