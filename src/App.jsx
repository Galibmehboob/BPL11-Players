import { Suspense, useState } from 'react'

import './App.css'

import AvailablePlayer from './components/AvailablePlayers/AvailablePlayer'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Banner from './components/Banner/Banner'
import Navbar from './components/NavBar/Navbar'

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
}

function App() {
  const playersPromise = fetchPlayers();
  const [coin, setCoin] = useState(80000)
  // const [count, setCount] = useState(0)

  return (
    <>


      <Navbar coin={coin}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>} key={playersPromise.id}>
        <AvailablePlayer playersPromise={playersPromise} setCoin={setCoin} coin={coin}></AvailablePlayer>
      </Suspense>
      <SelectedPlayers></SelectedPlayers>


    </>
  )
}

export default App
