import React, { useState } from 'react';
import "./country.css";

const Country = ({country, handleVisitedCountries}) => {

    const [visit , setvisit] = useState(false);
    const handleVisited = () => {
        setvisit(!visit);
        handleVisitedCountries(country);
    }
    return (
        <div className={`country-card ${visit && 'visited-country-card'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h1>Name: {country.name.common}</h1>
            <p>Population: {country.population.population}</p>
            <p>Area: {country.area.area} 
            <span className='tag'>{country.area.area > 50000 ? "Big Country" : "Small Country"}</span>
            </p>
            <button onClick={handleVisited}>
                {visit ?  "Visited" : "Not Visited"}
            </button>
        </div>
    );
};

export default Country;