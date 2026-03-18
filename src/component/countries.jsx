import React, { use,useState } from 'react';
import Country from './country';
import "./countries.css";

const Countries = ({countryPromise}) => {

    const [visitedCountries, setVisitedCountries] = useState([]);
    const handleVisitedCountries = (country) => {
            const newVisit = [...visitedCountries, country];
            setVisitedCountries(newVisit);
    }

    const countriesdata = use(countryPromise);
    const countries = countriesdata.countries;
    console.log(countries)
    return (
        <div>
         <p>Total Countries: {countries.length}</p>
         <p>Total Visited Countries: {visitedCountries.length}</p>
         <ol>
            {
                visitedCountries.map(country => <li 
                key={country.cca3.cca3}
                >{country.name.common}</li>)
            }
         </ol>
         <div className='countries'>
            {
            countries.map(country => <Country key={country.cca3.cca3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
            ></Country>)
         } 
         </div>
        </div>
    );
};

export default Countries;