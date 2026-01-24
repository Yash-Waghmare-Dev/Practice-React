import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { increment, decrement } from './Redux/Slice/counterSlice'

const App = () => {

  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h1>Redux Practice</h1>


        <h1>
          {count}
        </h1>

        <button onClick={()=> dispatch(increment())}>
          Increment
        </button>
        <button onClick={()=> dispatch(decrement())}>
          Decrement
        </button>
    
    </div>
  )
}

export default App
