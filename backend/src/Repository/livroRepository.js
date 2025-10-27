import { conection } from "./conection.js"

export async function listarLivros() {
  const comando = `SELECT * FROM livros`;

  const [registros] = await conection.query(comando);
  return registros;
}