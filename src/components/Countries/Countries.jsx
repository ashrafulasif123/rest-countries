import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './Countries.css'

const Countries = ({ countriesPromise }) => {
    const countries = use(countriesPromise)

    const [visitedCountries, setVisitedCountries] = useState([])
    const [visitedFlags, setVisitedFlags] = useState([])

    const handleVisitedCountries = (country) => {
        const newVisitedCountries = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountries)
        // console.log(visitedCountries)
    }

    const handleRemoveVisited = (country) => {
        const removeVisitedCountry = visitedCountries.filter(c => c.ccn3 !== country.ccn3 )
        setVisitedCountries(removeVisitedCountry)
    }

    const handleVisitedFlags = (flag) =>{
        const newVisitedFlags = [...visitedFlags, flag]
        setVisitedFlags(newVisitedFlags)
        
    }

    const handleRemoveFlags = (flags) =>{
        const removeVisitedFlags = visitedFlags.filter(f => f !== flags)
        setVisitedFlags(removeVisitedFlags)
    }

    return (
        <div>
            <div className=''>
                <h1>Countries: {countries.filter(country => country.independent === true).length}</h1>
                <h2>Visited Countries: {visitedCountries.length}</h2>
                <h2>Total Visited flags: {visitedFlags.length}</h2>
            </div>
            <div className='visited-flags-container'>
                {
                    visitedFlags.map((flag, index) => <img key={index} src={flag}></img>)
                }
            </div>
            <ol className=''>
                {visitedCountries.map(country =>  <li key={country.ccn3}>{country.name.common}</li>)}
            </ol>
            <div className='countries'>
                {
                    countries.map(country => <Country key={country.ccn3} country={country} handleVisitedCountries={handleVisitedCountries} visitedCountries={visitedCountries} handleRemoveVisited={handleRemoveVisited} handleVisitedFlags={handleVisitedFlags} handleRemoveFlags={handleRemoveFlags}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;