import React, { useContext } from 'react'
import { CountContext } from '../App'

const Child = () => {

    const {count, dispatch } = useContext(CountContext)
    const handleClick = () =>{
        dispatch ({
            type: "INC"
        })
    }

  return (
    <>
    <h1>Count :{count}</h1>

    <button onClick={handleClick}>Increase</button>
    </>
  )
}

export default Child