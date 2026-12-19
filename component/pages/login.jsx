import React, { useState } from 'react';
import './login.css';
import { data } from 'react-router';

function Login() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");
  const [eror,seteror]=useState("")
  const [isloading,setloading] =useState(false)
  const [log,setlog]=useState(() => {
  const saved = localStorage.getItem("userdata")
  return saved ? JSON.parse(saved) : null
} )

function Logout() {
localStorage.removeItem("userdata") 
seteror("")
setloading("")
setusername("")
setpassword("")
setlog("")
}

  function handleSubmit(e) {
    e.preventDefault()
    seteror("")

    if (username.trim() === "" || password.trim ()=== "")  {
        seteror("username ou mot de pass incorect")
        return
        
    }
    setloading(true);
    fetch('https://dummyjson.com/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({  username,    password  }),
})
.then(res => {
     if (!res.ok) {
          throw new Error("Pas de liste");
        }
        return res.json();
      })
      .then((data) => {
        const user= {
          id:data.id,
          firstName:data.firstName
        }
        localStorage.setItem("userdata",JSON.stringify(user))
        setlog(user)
      } )
      .catch(problem => {        seteror(problem.message);
      })
      .finally(() => {
        setloading(false);
      });

    
  }

if (log) {
    return (
      <>
      <h1>Bienvenue Mr {log.firstName}</h1>
      <button onClick={Logout}>Logout</button>
      </>
    )
  
}
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back</h1>
        <p className="login-subtitle">Connectez-vous à votre compte</p>

        <div className="input-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            placeholder="Votre username"
            value={username}
            onChange={(event) => setusername(event.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Votre mot de passe"
            value={password}
            onChange={(event) => setpassword(event.target.value)}
          />
        </div>
        {eror && <p className="error-message">{eror}</p> }
        <button type="submit" disabled = {isloading} className="login-button">
          {isloading ? "try to login ..." : "login"}
        </button>

        <p className="register-text">
          Vous n'avez pas de compte ? <a href="#">S'inscrire</a>
        </p>
      </form>
    </div>
  );
}

export default Login;