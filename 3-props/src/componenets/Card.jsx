import React from 'react'
const Card = (propss) => {
    console.log(propss)
    return (
     <div className="card">
        <img src={propss.img} alt="" />
        <h1>{propss.user},{propss.age}</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi, odit?</p>
        <button>View profile</button>
      </div>
  )
}

export default Card