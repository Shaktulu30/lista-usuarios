import { useState, useEffect, useRef } from "react";
import ListItem from "./components/ListItem";

function App() {
  const [users, setUsers] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchUsers = new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, name: "Ana Pérez", email: "ana.perez@example.com" },
          { id: 2, name: "Luis Gómez", email: "luis.gomez@example.com" },
          { id: 3, name: "María López", email: "maria.lopez@example.com" },
        ]);
      }, 2000);
    });

    fetchUsers.then((data) => {
      setUsers(data);
      setCargando(false);
      if (inputRef.current) {
        inputRef.current.focus();
      }
    });
  }, []);

  const usuariosFiltrados = users.filter((user) =>
    user.name.toLowerCase().includes(busqueda.toLowerCase()),
  );

  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", borderRadius: "8px", maxWidth: "500px", margin: "1rem auto" }}>
      <h1>Lista de Usuarios</h1>
      <input
        ref={inputRef}
        placeholder="Buscar usuario..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      {cargando ? (
        <p>Cargando...</p>
      ) : (
        <ul>
          {usuariosFiltrados.map((user) => (
            <ListItem key={user.id} user={user} />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
