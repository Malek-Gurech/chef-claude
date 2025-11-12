import { GoogleGenerativeAI } from "@google/generative-ai";

// Use your API key from the .env
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_CHEF_API_KEY);

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe
they could make with some or all of those ingredients.
You don't need to use every ingredient they mention.
The recipe can include a few extra ingredients if needed.
Always format your answer in clean **Markdown** with sections for title, ingredients, and steps.
`;

export async function getRecipeFromGemini(ingredientsArr) {
  const ingredientsString = ingredientsArr.join(", ");

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
${SYSTEM_PROMPT}

User ingredients: ${ingredientsString}
Please suggest a recipe.
`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    return text;
  } catch (error) {
    console.error("Gemini API error:", error);
    throw error;
  }
}
