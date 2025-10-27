import * as repo from "../Repository/loginRepository.js";
import { generateToken } from '../utils/jwt.js';

import { Router } from 'express';
const endpoints = Router();

endpoints.post('/login', async (req, resp) =>{
    const novoLogin = (req.body);

    const id = await repo.criarConta(novoLogin);
   resp.send({ novoId: id });
})

export default endpoints;