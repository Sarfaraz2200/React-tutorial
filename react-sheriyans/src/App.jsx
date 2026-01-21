import React, { useState } from 'react'

const App = () => {
  const[count,setCount] = useState(0);
  return (
    <div>
      <p>{count}</p>
      <button onClick={()=>setCount(count+1)} >increase</button>
      <button onClick={()=>setCount(0)} >reset</button>
    </div>
  )
}

export default App