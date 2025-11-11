import React, {useEffect, useState} from 'react';
import axios from 'axios';

export default function App(){
  const [stocks,setStocks] = useState([]);

  useEffect(()=>{
    axios.get('/api/stocks')
      .then(r=>setStocks(r.data))
      .catch(e=>console.error(e));
  },[]);

  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <h1>Stock App — Demo</h1>
      <ul>
        {stocks.map(s=>(
          <li key={s.id}>{s.symbol} — {s.price}</li>
        ))}
      </ul>
    </div>
  );
}
