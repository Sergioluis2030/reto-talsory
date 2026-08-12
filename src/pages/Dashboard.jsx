import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { rotateMatrix } from "../api.js";

const DEFAULT_MATRIX = `[
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]`;

function MatrixTable({ title, matrix }) {
  if (!matrix) return null;
  return (
    <div className="matrix-block">
      <h3>{title}</h3>
      <table>
        <tbody>
          {matrix.map((row, i) => (
            <tr key={i}>
              {row.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatsTable({ stats }) {
  if (!stats) return null;
  return (
    <div className="stats-block">
      <h3>Estadísticas de la matriz rotada</h3>
      <ul>
        <li>Máximo: {stats.max}</li>
        <li>Mínimo: {stats.min}</li>
        <li>Promedio: {stats.average}</li>
        <li>Suma total: {stats.sum}</li>
        <li>¿Es diagonal?: {stats.isDiagonal ? "Sí" : "No"}</li>
      </ul>
    </div>
  );
}

export default function Dashboard() {
  const [input, setInput] = useState(DEFAULT_MATRIX);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setResult(null);

    let matrix;
    try {
      matrix = JSON.parse(input);
    } catch (err) {
      setError("El texto ingresado no es un JSON de matriz válido, ej: [[1,2],[3,4]]");
      return;
    }

    const token = localStorage.getItem("token");
    setLoading(true);
    try {
      const data = await rotateMatrix(matrix, token);
      setResult(data);
    } catch (err) {
      if (err?.response?.status === 401) {
        setError("Sesión expirada, vuelve a iniciar sesión");
        localStorage.removeItem("token");
        navigate("/login");
      } else {
        setError(err?.response?.data?.error || "Ocurrió un error al rotar la matriz");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <header>
        <h1>Dashboard - Rotación de Matriz</h1>
        <button className="secondary" onClick={logout}>
          Cerrar sesión
        </button>
      </header>

      <form onSubmit={handleSubmit} className="matrix-form">
        <label>
          Matriz de entrada (JSON, arreglo de arreglos)
          <textarea
            rows={8}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Calculando..." : "Rotar matriz y ver estadísticas"}
        </button>
      </form>

      {result && (
        <section className="results">
          <MatrixTable title="Matriz original" matrix={result.input} />
          <MatrixTable title="Matriz rotada (90° horario)" matrix={result.rotated} />
          <StatsTable stats={result.stats} />
        </section>
      )}
    </div>
  );
}
