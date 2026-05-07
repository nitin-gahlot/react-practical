import React from 'react'

const Child = (props) => {
  return (
    <div>
        <h1>{props.username}</h1>
        <h2>{props.age1}</h2>

    </div>
  )
}

export default Child