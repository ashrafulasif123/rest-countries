import React, { useState } from 'react';
import './Country.css'

const Country = ({ country, handleVisitedCountries, handleRemoveVisited, handleVisitedFlags }) => {
    // console.log(country)
    const [visited, setVisited] = useState(false)
    /* const handleVisited = () => {
        setVisited(!visited)
    } */

    const handleVisited = () => {

        // if (visited === true) {
        //     setVisited(false)
        // }
        // else {
        //     setVisited(true)
        // }
        // setVisited(!visited)
        // if (visited) {
        //     handleVisitedCountries(country)
        // }

        const newVisited = !visited;
        setVisited(newVisited);

        if (newVisited) {
            handleVisitedCountries(country);
            // handleVisitedFlags(country.flags.png)
        }
        else{
            handleRemoveVisited(country)
            // handleRemoveFlags(country.flags.png)
        }

    }

    return (
        // <div className={`country ${visited ? 'country-visited' : 'country-not-visited'}`}>
        <div className={`country fav-color ${visited && 'country-visited'}`}>
            <h3>Name: {country.name.common}</h3>
            <img src={country.flags.png} alt="" />
            <p>Independent : {country.independent ? 'Freedom' : 'Not Freedom'}</p>
            <button className={visited ? 'btn-visited' : 'btn-not-visited'}
                onClick={handleVisited}>{visited ? 'Visited' : 'Not Visited'}</button>
                {/* <button onClick={() => visited ? handleVisitedFlags(country.flags.png) : handleRemoveFlags(country.flags.png)}>Add Visited Flag</button> */}
                {/* <button onClick={handleVisitedFlags}>Add Visited Flag</button> */}
                <button onClick={() => handleVisitedFlags(country.flags.png) }>Add Visited Flag</button>
        </div>
    );
};

export default Country;