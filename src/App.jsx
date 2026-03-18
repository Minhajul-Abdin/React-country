import { Suspense } from 'react'
import './App.css'
import Countries from './component/countries'

const countryPromise = fetch('https://openapi.programming-hero.com/api/all')
.then(res => res.json())

function App() {

  return (
    <>
          <h2>React Countries 101</h2>
          <Suspense fallback={<p>Waiting for Countries to arrive...</p>}>
            <Countries countryPromise={countryPromise}></Countries>
          </Suspense>
    </>
  )
}

export default App
