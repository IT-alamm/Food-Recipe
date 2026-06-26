import React from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../hooks/useFavorites';
import { Heart, ArrowLeft } from 'lucide-react';

const Favorites = () => {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-primary/20 rounded-2xl">
          <Heart className="w-8 h-8 text-primary fill-primary" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold">Your Favorite Recipes</h1>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-3xl border border-border">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold mb-4">No favorites yet</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            You haven't saved any recipes yet. Browse our collection and click the heart icon on recipes you love!
          </p>
          <Link 
            to="/"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-full font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Discover Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((recipe) => (
            <RecipeCard 
              key={recipe.idMeal} 
              recipe={recipe} 
              isFavorite={isFavorite(recipe.idMeal)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
