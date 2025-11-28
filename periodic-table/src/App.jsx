import { useEffect, useState } from 'react'
import './App.css'


function App() {
  const [data, setData] = useState([])

  useEffect(() => {
    async function fetchData() {
      fetch('http://localhost:3333/periodictable')
        .then(response => response.json())
        .then(data => {
          const promises = data.map(element =>
            fetch(`http://localhost:3333/periodictable/${element}`)
              .then(response => response.json())
              .catch(error => { console.error(`Error fetching data for ${element}:`, error); })
          );

          Promise.all(promises)
            .then(results => {
              setData(results);
            });
        })
        .catch(error => {
          console.error('Error fetching data:', error);
        });
    }
    fetchData();
  }, [])

  return (
    <div style={{display: 'flex', flexWrap: 'wrap'}}>
      {data.map((element, index) => (
        <div key={index} style={{border: '1px solid black'}}>
          <h2>{element?.data?.name} ({element?.data?.symbol})</h2>
          <p>Atomic Number: {element?.data?.number}</p>
          <p>Atomic Mass: {element?.data?.atomic_mass}</p>
          <p>Category: {element?.data?.category}</p>
          <p>Phase: {element?.data?.phase}</p>
        </div>
      ))} 
    </div>
  )
}

export default App
