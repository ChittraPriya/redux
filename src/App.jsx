import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, reset, selectCount } from './redux/features/counter/counterSlice';

const App = () => {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  const handleIncrease = () => {
    dispatch(increment())
  }
  const handleDecrease = () => {
    dispatch(decrement())
  }
  const handleReset = () => {
    dispatch(reset())
  }
  return (
    <>
    <h1>Count : {count} </h1>
    <button onClick={handleIncrease}>Increment</button>&nbsp;
    &nbsp;&nbsp;
    <button onClick={handleDecrease}>Decrement</button>&nbsp;
    &nbsp;&nbsp;
    <button onClick={handleReset}>Reset</button>&nbsp;

    </>
  )
}

export default App