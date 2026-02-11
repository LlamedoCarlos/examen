const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {
	it("GET /cafes devuelve status 200 y un arreglo con al menos un objeto", async () => {
		const response = await request(server).get("/cafes");
		expect(response.status).toBe(200);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body.length).toBeGreaterThan(0);
		expect(typeof response.body[0]).toBe("object");
	});

	it("DELETE /cafes/:id devuelve status 404 si el id no existe", async () => {
		const response = await request(server).delete("/cafes/9999");
		expect(response.status).toBe(404);
	});

	it("POST /cafes agrega un nuevo café y devuelve status 201", async () => {
		const nuevoCafe = { id: 5, nombre: "Latte" };
		const response = await request(server)
			.post("/cafes")
			.send(nuevoCafe);
		expect(response.status).toBe(201);
		expect(Array.isArray(response.body)).toBe(true);
		expect(response.body.some(cafe => cafe.id === 5 && cafe.nombre === "Latte")).toBe(true);
	});

	it("PUT /cafes/:id devuelve status 400 si el id del parámetro es diferente al del payload", async () => {
		const cafeActualizado = { id: 10, nombre: "Espresso" };
		const response = await request(server)
			.put("/cafes/99")
			.send(cafeActualizado);
		expect(response.status).toBe(400);
	});
});
