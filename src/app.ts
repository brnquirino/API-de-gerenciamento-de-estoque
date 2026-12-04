import fastify from "fastify";
import { healthRoutes } from "./routes/health.route";
import { usersRoutes } from "./routes/users.routes";
import { poolPromise } from "./database/connection";
import { AppError } from "./errors/AppError";
import { validatorCompiler } from "fastify-type-provider-zod";
import { hasZodFastifySchemaValidationErrors } from "fastify-type-provider-zod";

export const app = fastify({logger: true});
app.setValidatorCompiler(validatorCompiler);

app.register(healthRoutes);
app.register(usersRoutes);
app.setErrorHandler((error, request, reply)=>{
    if(hasZodFastifySchemaValidationErrors(error)){
        return reply.status(400).send({mensagem: "Dados enviados inválidos", detalhes: error.validation})
    };

    if (error instanceof AppError){
        return reply.status(error.statusCode).send({mensagem: error.message})
    };

    return reply.status(500).send({mensagem: "Falha no servidor"})
});
app.addHook("onClose", async ()=>{
    const pool = await poolPromise;
    
    await pool.close(10);
});