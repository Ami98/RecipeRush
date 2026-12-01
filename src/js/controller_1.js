const recipeContainer = document.querySelector('.recipe');

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////
/* console.log(
  'https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886',
); */

/*step 1:  Loading a Recipe from API */

const showRecipe = async function () {
  try {
    const res = await fetch(
      // 'https://forkify-api.jonas.io/api/v2/recipes/5ed6604591c37cdc054bc886',
      'https://forkify-api.jonas.io/api/v2/recipes/664c8f193e7aa067e94e877e',
    );
    const data = await res.json();
    /*  console.log("response", res);
    console.log("Data", data); */

    if (!res.ok) throw new Error(`${data.message} (${res.status})`);
    // console.log(res, data);
    /* let recipe = data.data.recipe;
    console.log(recipe); */

    let { recipe } = data.data;
    recipe = {
      id: recipe.id,
      title: recipe.title,
      publisher: recipe.publisher,
      sourceUrl: recipe.source_url,
      image: recipe.image,
      servings: recipe.servings,
      cookingTime: recipe.cooking_time,
      ingredints: recipe.ingredints,
    };
    console.log(recipe);
  } catch (err) {
    alert(err);
  }
};

showRecipe();
