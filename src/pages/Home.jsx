import React, { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import RecipeCard from '../components/RecipeCard';
import { fetchRecipesByName, fetchCategories, fetchRecipesByCategory } from '../services/api';
import { useFavorites } from '../hooks/useFavorites';
import { Loader2 } from 'lucide-react';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('');
  const [loading, setLoading] = useState(true);
  
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      const cats = await fetchCategories();
      setCategories(cats);
      
      // Load initial random or default recipes (e.g., search for empty string or a default word)
      const initialRecipes = await fetchRecipesByName('');
      setRecipes(initialRecipes);
      setLoading(false);
    };
    
    loadInitialData();
  }, []);

  const handleSearch = async (query) => {
    setLoading(true);
    setActiveCategory(''); // clear category when searching
    const results = await fetchRecipesByName(query);
    setRecipes(results);
    setLoading(false);
  };

  const handleCategorySelect = async (category) => {
    setActiveCategory(category);
    setLoading(true);
    if (category === '') {
      const results = await fetchRecipesByName('');
      setRecipes(results);
    } else {
      const results = await fetchRecipesByCategory(category);
      setRecipes(results);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Find Your Next <span className="text-primary">Culinary Masterpiece</span>
        </h1>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl mx-auto">
          Explore thousands of recipes from around the globe. Whether you're craving something sweet, savory, or spicy, we've got you covered.
        </p>
        <SearchBar onSearch={handleSearch} />
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6">
        <div className="mb-8 sticky top-20 z-40 bg-background/80 backdrop-blur-md pb-4 pt-2 -mx-6 px-6 border-b border-border/50">
          <CategoryFilter 
            categories={categories}
            activeCategory={activeCategory}
            onSelectCategory={handleCategorySelect}
          />
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="w-10 h-10 animate-spin text-primary" />
          </div>
        ) : recipes && recipes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {recipes.map((recipe) => (
              <RecipeCard 
                key={recipe.idMeal} 
                recipe={recipe} 
                isFavorite={isFavorite(recipe.idMeal)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border border-border">
            <h2 className="text-2xl font-bold mb-2">No recipes found</h2>
            <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
