export const state = {
  recipe: {},
};

export const loadRecipe = async function (id) {
    try {
        // 2. Fetch recipe
        const res = await fetch(
            `https://forkify-api.jonas.io/api/v2/recipes/${id}`,
            // 'https://forkify-api.jonas.io/api/v2/recipes/664c8f193e7aa067e94e877e',
        );
        const data = await res.json();
        /*  console.log("response", res);
          console.log("Data", data); */

        if (!res.ok) throw new Error(`${data.message} (${res.status})`);
        // console.log(res, data);
        let recipes = data.data.recipe;
        console.log(recipes);

        const { recipe } = data.data;
        state.recipe = {
            id: recipe.id,
            title: recipe.title,
            publisher: recipe.publisher,
            sourceUrl: recipe.source_url,
            image: recipe.image_url,
            servings: recipe.servings,
            cookingTime: recipe.cooking_time,
            ingredients: recipe.ingredients,
        };
        console.log(state.recipe);
    } catch (err) {
        alert(err)
    }
};
