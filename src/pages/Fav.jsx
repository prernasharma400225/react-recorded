import React from 'react'
import RecipeCard from '../components/RecipeCard';

const Fav = () => {
    const favroite = JSON.parse(localStorage.getItem("fav") || "[]");

    const renderrecipe = favroite.map((recipe) => {
        <RecipeCard key={recipe.id} recipe= {recipe}/>
    })
  return (
    <div className='flex flex-wrap'>
        {favroite.length > 0 ? renderrecipe : "No favroite found!"}
    </div>
  )
}

export default Fav