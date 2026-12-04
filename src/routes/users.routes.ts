import { FastifyInstance } from "fastify";
import { getUserById, createUser, deleteUser, alterInfoUser } from "../controllers/users.Controller";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { CreateUserSchema } from "../schemas/users.schemas";

export async function usersRoutes(app: FastifyInstance){
    app.withTypeProvider<ZodTypeProvider>().post("/user", {schema: {body: CreateUserSchema}}, createUser);
    app.get("/user/:id", getUserById);
    app.patch("/user/:id", alterInfoUser);
    app.delete("/user/:id", deleteUser);
};