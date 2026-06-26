import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchRecipeById } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { Loader2, ArrowLeft, Heart, Clock, Users, Flame } from 'lucide-react';

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const loadRecipe = async () => {
      setLoading(true);
      const data = await fetchRecipeById(id);
      setRecipe(data);
      setLoading(false);
    };
    loadRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center">
        <h2 className="text-2xl font-bold mb-4">Recipe not found</h2>
        <Link to="/" className="text-primary hover:underline flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    );
  }

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    if (recipe[`strIngredient${i}`]) {
      ingredients.push({
        ingredient: recipe[`strIngredient${i}`],
        measure: recipe[`strMeasure${i}`]
      });
    }
  }

  const favorite = isFavorite(recipe.idMeal);

  return (
    <div className="max-w-5xl mx-auto px-6 py-8 pb-20">
      <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to recipes
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left Column: Image and Meta */}
        <div className="space-y-6">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
            <img 
              src={recipe.strMealThumb} 
              alt={recipe.strMeal} 
              className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <button
              onClick={() => toggleFavorite(recipe)}
              className="absolute top-4 right-4 p-4 rounded-full bg-background/50 backdrop-blur-md hover:bg-background transition-colors border border-white/10"
            >
              <Heart className={`w-6 h-6 transition-colors ${favorite ? 'fill-primary text-primary' : 'text-white'}`} />
            </button>
          </div>

          <div className="flex flex-wrap gap-4 pt-4">
            {recipe.strCategory && (
              <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground">
                {recipe.strCategory}
              </span>
            )}
            {recipe.strArea && (
              <span className="px-4 py-2 bg-secondary rounded-full text-sm font-medium text-secondary-foreground">
                {recipe.strArea}
              </span>
            )}
          </div>
        </div>

        {/* Right Column: Details */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-tight">
            {recipe.strMeal}
          </h1>

          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-primary/20 p-2 rounded-lg text-primary">🥘</span> 
              Ingredients
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ingredients.map((item, index) => (
                <li key={index} className="flex justify-between items-center bg-card p-3 rounded-xl border border-border">
                  <span className="font-medium text-foreground">{item.ingredient}</span>
                  <span className="text-muted-foreground text-sm">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span className="bg-primary/20 p-2 rounded-lg text-primary">👨‍🍳</span> 
              Instructions
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed text-lg bg-card p-6 rounded-2xl border border-border whitespace-pre-line">
              {recipe.strInstructions}
            </div>
          </div>
          
          {recipe.strYoutube && (
            <div className="mt-8 pt-8 border-t border-border">
               <a 
                 href={recipe.strYoutube}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="inline-flex items-center justify-center gap-2 w-full py-4 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl font-bold transition-colors"
               >
                 Watch on YouTube
               </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
