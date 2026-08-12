import axios from "axios";

// Configura estas URLs con la IP pública (o dominio) de tu EC2.
// Se pueden sobreescribir en tiempo de build con variables de entorno de Vite:
//   VITE_NODE_API_URL=http://<ec2-ip>:3001 VITE_GO_API_URL=http://<ec2-ip>:8080 npm run build
export const NODE_API_URL = import.meta.env.VITE_NODE_API_URL || "http://localhost:3001";
export const GO_API_URL = import.meta.env.VITE_GO_API_URL || "http://localhost:8080";

export async function login(username, password) {
  const { data } = await axios.post(`${NODE_API_URL}/auth/login`, { username, password });
  return data.token;
}

export async function rotateMatrix(matrix, token) {
  const { data } = await axios.post(
    `${GO_API_URL}/api/rotate`,
    { matrix },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data;
}
