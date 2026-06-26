import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const RecipeCard = ({ recipe, isFavorite, onToggleFavorite }) => {
  return (
    <div className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] flex flex-col h-full relative">
      <div className="relative overflow-hidden aspect-square">
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite(recipe);
          }}
          className="absolute top-4 right-4 p-3 rounded-full bg-background/50 backdrop-blur-md hover:bg-background transition-colors border border-white/10 z-10"
        >
          <Heart 
            className={`w-5 h-5 transition-colors ${isFavorite ? 'fill-primary text-primary' : 'text-white'}`} 
          />
        </button>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-white line-clamp-2 leading-tight">
            {recipe.strMeal}
          </h3>
        </div>
        
        {recipe.strCategory && (
          <span className="inline-block px-3 py-1 bg-secondary/50 rounded-full text-xs font-medium text-secondary-foreground w-max mb-4">
            {recipe.strCategory}
          </span>
        )}
        
        <div className="mt-auto pt-4 border-t border-border/50">
          <Link 
            to={`/recipe/${recipe.idMeal}`}
            className="block w-full text-center py-2.5 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-xl font-medium transition-colors"
          >
            View Recipe
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
