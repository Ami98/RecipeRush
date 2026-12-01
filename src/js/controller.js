import * as model from './model.js';
import recipeView from './views/recipeView.js';


import 'core-js/stable';
import 'regenerator-runtime/runtime';
import recipeView from './views/recipeView.js';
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

const controlRecipes = async function () {
  try {
    // 3 get Recipe ID from url and load according recipe
    const id = window.location.hash.slice(1);
    console.log(id);
    if (!id) return;
    // 1 loading recipes
    //  1a. Show spinner immediately
    recipeView.renderSpinner();

    // 2. Fetch recipe
    // async fun return promise so we add await
    await model.loadRecipe(id);
    // const { recipe } = model.state;

    // 2 - rendering the Recipes
    // const recipeView = new recipeView(model.state.recipe);
    recipeView.render(model.state.recipe);
  } catch (err) {
    alert(err);
  }
};

// controlRecipes();

/* window.addEventListener('hashchange', controlRecipes);
window.addEventListener('load', controlRecipes); */

['hashchange', 'load'].forEach(ev =>
  window.addEventListener(ev, controlRecipes),
);
