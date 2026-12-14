
import React from 'react';
import { Link, useParams } from 'react-router';
import parfums from './data/frangence';
import Header from './Header';
import './details.css';

function Details() {
    const { id } = useParams();

    const parf = parfums.find(
        (parfum) => parfum.id === Number(id)
    );

    if (!parf) {
        return (
            <>
                <Header />
                <div className="not-found">
                    <h2>Votre parfum n'est pas trouvé</h2>
                    <Link to="/">Retour à l'accueil</Link>
                </div>
            </>
        );
    }

    const parfindex = parfums.findIndex(
        (parfum) => parfum.id === Number(id)
    );

    const precedent = parfums[parfindex - 1];
    const suivant = parfums[parfindex + 1];

    const { titre, marque, prix } = parf;

    return (
        <>
            <Header />

            <div className="details-page">

                <div className="details-image">
                    <span className="details-badge">
                        COLLECTION EXCLUSIVE
                    </span>

                    <div className="grand-flacon">
                        ✧
                    </div>

                    <span className="image-decoration">
                        LUXURY FRAGRANCE
                    </span>
                </div>

                <div className="details-info">

                    <span className="details-subtitle">
                        PARFUMERIE DE LUXE
                    </span>

                    <h1>{titre}</h1>

                    <div className="ligne-doree"></div>

                    <p className="details-marque">
                        Maison : <strong>{marque}</strong>
                    </p>

                    <p className="details-description">
                        Découvrez une fragrance unique et élégante,
                        conçue pour révéler votre personnalité et
                        laisser une impression inoubliable.
                    </p>

                    <div className="details-prix">
                        {prix === 0 ? 'Gratuit' : `${prix} DH`}
                    </div>

                    <button className="acheter-btn">
                        Découvrir ce parfum ↗
                    </button>

                    <div className="details-separation"></div>

                    <div className="navigation">

                        {precedent ? (
                            <Link to={`/parfum-homme/${precedent.id}`}>
                                <span>← PRÉCÉDENT</span>
                            
                            </Link>
                        ) : (
                            <span></span>
                        )}

                        {suivant && (
                            <Link to={`/parfum-homme/${suivant.id}`}>
                                <span>SUIVANT →</span>
                                
                            </Link>
                        )}

                    </div>

                </div>
            </div>
        </>
    );
}

export default Details;
