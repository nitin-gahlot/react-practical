import React from 'react'
import Child from './Child'

const Parent = () => {
    const name="nitingahlot"
    const age=23
  return (
    <div>
        <Child username={name} />
        <Child age1={age} />

    </div>
  )
}

export default Parent