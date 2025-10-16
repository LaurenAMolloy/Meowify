import { useState } from 'react'
import RandomCatBtn from './RandomCatBtn.jsx';
import CatDisplay from './CatDisplay.jsx';
import { fetchCat } from './api.jsx'
import '../src/App.css'

function App() {
  const [catList, setCatList] = useState([])
  
  const handleClick = async () => {
    const url = await fetchCat();
    //setCatUrl(url)
    setCatList(prev => [...prev, url])
  }
  
  return (
    <>
      <RandomCatBtn handleClick={handleClick} />
      <CatDisplay catList={catList} />
    </>
  )
}

export default App
