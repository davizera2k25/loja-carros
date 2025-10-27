import * as repo from '../Repository/livroRepository.js';
import { getAuthentication } from '../utils/jwt.js'

import multer from'multer';
import { Router } from "express";
const endpoints = Router();

const autenticador = getAuthentication();

const upload = multer({ dest: 'public/storage' })

endpoints.get('/livro', autenticador, async (req, resp) => {
    let registros = await repo.listarLivros();
    resp.send(registros);
  })

  export default endpoints;