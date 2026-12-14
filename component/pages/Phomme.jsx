
import React, {useEffect, useState } from 'react';
import parfums from '../data/frangence';
import './p.css';
import Stats from '../stats';
import Header from '../Header';
import { Link } from 'react-router';

function Phomme({titre,marque,prix,children}) {

    const [search, setsearch] = useState("");
    const [fiter, setfiter] = useState("all");
     const [invisiblee,settvi] =useState(true)





    // Recherche + filtre par prix
    const filterpar = parfums.filter((par) => {

        const rechercheNom = par.titre
            .toLowerCase()
            .includes(search.toLowerCase());

        const recherchePrix =
            fiter === "all" ||
            (fiter === "gratuit" && par.prix === 0) ||
            (fiter === "payant" && par.prix > 0);

        return rechercheNom && recherchePrix;
    });

    return (
        <>
        <Header />
            <Stats parfums={filterpar} />

            <div className="riha">

                <div className="entete">
                    <span>COLLECTION EXCLUSIVE</span>
                    <h1>Nos Parfums</h1>
                    <p>Découvrez notre collection de fragrances élégantes.</p>
                </div>
                <div className='vali'>
<select
          value={fiter}
          onChange={(event) => setfiter(event.target.value)}
        >
          <option value="all">All Courses</option>
          <option value="gratuit">Free Courses</option>
          <option value="payant">Paid Courses</option>
        </select></div>
                {/* RECHERCHE */}
                <div className="search-container">
                    
                    <span className="search-icon">⌕</span>

                    <input 
                        type="text"
                        placeholder="Rechercher un parfum..."
                        value={search}
                        onChange={(e) => setsearch(e.target.value)}
                    />
                </div>

              
                {/* GRILLE */}
                <div className="grille">

                    {filterpar.length > 0 ? (

                        filterpar.map((par) => (
                            <div className="twichia" key={par.id}>

                                <div className="image-parfum">
                                    <span className="badge">EXCLUSIF</span>
                                    <div className="flacon">✧</div>
                                </div>

                                <div className="info">
                                    <h2> # {par.id} - {par.titre}</h2>
                                    <p className="marque">{par.marque}</p>

                                    <div className="bas">
                                        <span className="prix">
                                            {par.prix ===0 ? "gratuit" : `${par.prix} DH`} 
                                        </span>
                                    
              <button onClick={() => settvi (!invisiblee)}>
        {invisiblee ? "Hide Description" : "Show Description"}
      </button>
      {invisiblee && <p>{par.marque}</p>}
                                        
                            <Link to ={`/parfum-homme/${par.id}`}>click ici</Link>
                                    </div>
                                </div>

                            </div>
                        ))

                    ) : (
                        <div className="aucun-resultat">
                            <h2>Aucun parfum trouvé 😕</h2>
                            <p>Essayez une autre recherche ou un autre filtre.</p>
                        </div>
                    )}

                </div>
            </div>
        </>
    );
}

export default Phomme;
