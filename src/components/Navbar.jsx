import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-center mb-10 gap-x-10 text-sm'>
        <NavLink className={({isActive})=> isActive ? "text-red-300" : ""} to="/">Home</NavLink>
        <NavLink className={({isActive})=> isActive ? "text-red-300" : ""} to="/recipes"> Recipes</NavLink>
        <NavLink className={({isActive})=> isActive ? "text-red-300" : ""} to='/about'>About</NavLink>
        <NavLink className={({isActive})=> isActive ? "text-red-300" : ""} to='/create-recipes'>Create</NavLink>
        <NavLink className={({isActive})=> isActive ? "text-red-300" : ""} to='/fav'>Favroite</NavLink>
    
    </div>
  )
}

export default Navbar