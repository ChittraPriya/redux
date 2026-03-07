import React, { useReducer, useState } from 'react'

//create  Reducer Function
const reducer = (state, action) => {
  //If Case
  if (action.type == "INC") {
    return state + 1;
  }
  return state;
  // Switch case
  // switch (action.type) {
  //   case 'INC' :
  //     state = state + 1;
  //     break;
  // }
 // return state;
}
  //UseReducer Hook for state management
   const App = () => {

  // //useState Hook
  // const [count, setCount] = useState(0);
  const [count, dispatch] = useReducer(reducer, 0);

    const handleClick = ()=> {
      dispatch({
        type:'INC'
      })
    }
  return (
    <>
    <h1>Count :{count}</h1>

    <button onClick={handleClick}>Increase</button>
    </>
  )
}

export default App