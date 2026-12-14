import './stats.css'
import { useEffect } from 'react';
function Stats({ parfums }) {
    const total = parfums.length;
    
    const free = parfums.filter(p => p.prix === 0).length;
      const totl = parfums.length;
    
    useEffect(() => {
        document.title = `Total (${totl})`;
    }, [totl]);

    return (
        
        <div className="stats-container">

            <div className="stat-grid">
                <span>🧴</span>
                <h2>{total}</h2>
                <p>Total des parfums</p>
            </div>

            <div className="stat-grid">
                <span>🎁</span>
                <h2>{free}</h2>
                <p>Parfums gratuits</p>
            </div>

        </div>
    );
}

export default Stats;
