import React from 'react'
import yoi from './yoi.jpeg'
const Header = () => {
  return (
    <div className='header'>
        <div className="img" >
            <img src={yoi} height="100px" width="100px"/>
        </div>
        <div className="navbar">
            <nav>
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Courses</a>
            <a href="#">Placements</a>
            </nav>
        </div>
    </div>
  )
}

export default Header