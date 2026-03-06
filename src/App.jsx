import React, { useReducer, useState } from 'react'

const App = () => {
  // //useState Hoook
  // const [count, setCount] = useState(0);

  //Use Reducer Function
  const reducer = () => {
    const [state, dispatch] = useReducer(reducer, 0);
    const handleClick = ()=> {

      dispatch({
        type:'INC'
      })
    }
  ]
  return (
    <>
    <h1>Count :{count}</h1>

    <button onClick={handleClick}>Increase</button>
    </>
  )
}

export default App