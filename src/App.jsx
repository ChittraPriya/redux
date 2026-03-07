import React, { createContext, useReducer } from 'react'
import Child from './components/Child';

 export const CountContext = createContext();

const reducer = (state, action) => {
  if(action.type === 'INC'){
    return state + 1;
    }
    return state;
}

const App = () => {
  const [count, dispatch] = useReducer(reducer,2);
  return (
    <CountContext.Provider value={{count, dispatch}}>
      <Child />
    </CountContext.Provider>
  )
}

export default App