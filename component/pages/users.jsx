import React, { useState, useEffect } from 'react';
import './user.css';

function Users() {
  const [users, setuser] = useState([]);
  const [isloading, setloading] = useState(true);
  const [eror, seteror] = useState("");

  useEffect(() => {
    fetch('https://fooapi.com/api/users')
      .then(res => {
        if (!res.ok) {
          throw new Error("Pas de liste");
        }
        return res.json();
      })
      .then(data => {
        setuser(data.data);
      })
      .catch(problem => {
        seteror(problem.message);
      })
      .finally(() => {
        setloading(false);
      });
  }, []);

  return (
    <div className="users-container">
      <h1 className="users-title">Notre communauté</h1>

      {isloading && <h3>Liste des utilisateurs en cours...</h3>}

      {eror && <h2 className="error">Problème : {eror}</h2>}

      <div className="users-grid">
        {users.map(user => (
          <div className="user-card" key={user.id}>
            <div className="user-avatar">
              {user.name?.charAt(0).toUpperCase()}
            </div>

            <h2>{user.name}</h2>
            <p>✉️ {user.email}</p>
            <p>🎂 Age : {user.age}</p>
            <p>👤 {user.gender}</p>
            <p>🌍 {user.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;