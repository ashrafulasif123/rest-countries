import './App.css'
import Countries from './components/Countries/Countries'

const countriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name,capital,flags,independent,ccn3')
.then(res => res.json());

function App() {
  

  return (
    <>
      <Countries countriesPromise={countriesPromise}></Countries>
    </>
  )
}

export default App
