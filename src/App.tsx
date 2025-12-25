import { useEffect, useState, type ChangeEvent } from "react";

type Recipe = {
  id: number;
  name: string;
  ingredients: string[];
  instructions: string[];
};

const App = () => {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [shown, setShown] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        `https://dummyjson.com/recipes/search?q=${search}`
      );
      const data = await res.json();

      setRecipes(data.recipes);
    };

    const timer = setTimeout(fetchData, 200);

    return () => clearTimeout(timer);
  }, [search]);

  return (
    <main className="min-h-screen">
      <section className="pt-16 w-full max-w-xl mx-auto flex flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold mb-5 text-center">
          Auto complete search bar
        </h1>
        <input
          type="text"
          placeholder="Search for a recipe"
          value={search}
          onChange={handleChange}
          onClick={() => setShown(true)}
          onBlur={() => setShown(false)}
          className="border w-full max-w-md px-4 py-2 rounded-lg outline-none"
        />

        {shown && (
          <div className="flex flex-col gap-2 border-r border-b border-l w-full max-w-md pt-2 max-h-96 overflow-y-scroll">
            {recipes.map((recipe) => (
              <div
                key={recipe.id}
                className="p-2 hover:bg-green-50/5 transition-colors"
              >
                {recipe.name}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default App;
