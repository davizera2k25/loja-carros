  import express from 'express'
  import livroController from './Controller/livroController.js'
  import loginController from './Controller/loginController.js'


  export function adicionarRotas(api) {
    api.use(livroController);
    api.use(loginController);

    api.use('/public/storage', express.static('public/storage'))
  }
