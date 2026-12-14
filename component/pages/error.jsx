import React from 'react'
import { Link ,Outlet } from 'react-router'
import './error.css'
function error() {
  return (
    <div className="not-found">
      <div className="error-content">
        <h1 className="error-code">404</h1>

        <h2>Oups ! Page introuvable</h2>

        <p>
          La page que vous recherchez n'existe pas,
          a été déplacée ou est temporairement indisponible.
        </p>
        
          <Link to="/"><button className="back-button">Retour à l'accueil</button></Link>
        


        
      </div>
    </div>
  )
}

  

export default error