import { conection } from "./conection.js";

export async function criarConta(novoLogin) {
    const comando = `INSERT INTO login(usuario,senha)
    VALUES (?, MD5(?))`

    const [info] = await conection.query(comando, [
     novoLogin.usuario,
     novoLogin.senha
    ]);

    return info.insertId;
}