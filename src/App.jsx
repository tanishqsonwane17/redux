import React from 'react'
import { useSelector } from 'react-redux'

const App = () => {
  const count = useSelector((state)=>state.couter.value)
  return (
    <h1>{count}</h1>
  )
}

export default App