import { useEffect, useState } from 'react'
import './App.css'

const elements = ['hydrogen','helium'];


function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    const promises = elements.forEach(async (element) => {
      const response = fetch(`https://periodic-table-api.herokuapp.com/element/${element}`);
      const data = response.json();
      return data;
    })

    Promise.all(promises).then((values) => {
      setData(values);
    })
  }, [])

  return (
    <>
      {JSON.stringify(data)}
    </>
  )
}

export default App
