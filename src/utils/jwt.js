controller.js;

import { getAuthentication, generateToken } from "../utils/jwt.js";
const autenticador = getAuthentication();

endpoint.get('/usuario/login', async (req, resp) => {
    const email = req.body.email;
    const senha = req.body.senha;

    const registro = await LoginUsuario(email, senha);
    resp.send({
        mensagem: "Usuário Encontrado!",
        token: generateToken(registro)
    })
})

repo.js;

export async function LoginUsuario(email, senha) {
  const comando = `
    SELECT id, nome, email
    FROM usuario
    WHERE email = ?
    AND senha = MD5(?)
  `;

  const [rows] = await connection.query(comando, [email, senha]);
  return rows; // retorna array de usuários
}
