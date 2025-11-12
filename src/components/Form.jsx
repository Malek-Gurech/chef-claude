import React from "react";
import { useState } from "react";
import Recipe from "./Recipe";
import Ingredients from "./Ingredients";
import { getRecipeFromGemini } from "../ai";

const Form = () => {
  const [ingredients, setIngredients] = useState([]);
  const [recipe, setRecipe] = useState("");


  async function getRecipe() {
    const generatedRecipe = await getRecipeFromGemini(ingredients); 
    setRecipe(generatedRecipe);
  }

  function addIngredient(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prevIngredients) => [...prevIngredients, newIngredient]);
  }

  return (
    <main>
      <form action={addIngredient} className="add-ingredient-form">
        <input
          type="text"
          placeholder="eg. butter milk"
          aria-label="add ingredient"
          name="ingredient"
        />
        <button>Add ingredient</button>
      </form>
      {ingredients.length > 0 && <Ingredients ingredients={ingredients} getRecipe={getRecipe} /> }
      {recipe && <Recipe recipe={recipe} />}
    </main>
  );
};

export default Form;
