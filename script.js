const searchBTN = document.getElementById("search-button");
const searchInput = document.getElementById("search-input");
const meals = document.getElementById("meals");
const errorContainer = document.getElementById("error-container");
const resultHeading = document.getElementById("result-heading");
const mealContainer = document.querySelectorAll(".meal-container");
const backButton = document.getElementById("back-button");
const mealDetailsContainer = document.getElementById("meal-detail-content");
const mealDetails = document.getElementById("meal-detail");


const Base_URL = "https://www.themealdb.com/api/json/v1/1/";
const searchURL = `${Base_URL}/search.php?s=`;
const lookupURL = `${Base_URL}/lookup.php?i=`;



searchBTN.addEventListener("click", searchMeals);
meals.addEventListener("click", handleMealClick);
backButton.addEventListener("click", function () {
    mealDetails.classList.add("hidden");
});

searchInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        searchMeals();
    }
});

//Handle edge case

async function searchMeals() {

    const searchTerm = searchInput.value.trim();

    if (!searchTerm) {
        errorContainer.textContent = "Please enter a search term.";
        meals.innerHTML = "";
        resultHeading.textContent = "";
        return;
    }


    try {

        resultHeading.textContent = `Searching results for "${searchTerm}":`;
        meals.innerHTML = "";
        errorContainer.classList.add("hidden");

        const response = await fetch(`${searchURL}${searchTerm}`);
        const data = await response.json();
        console.log("Data received:", data);


        if (data.meals === null) {
            errorContainer.textContent = `No results found for "${searchTerm}" Try another search term.`;
            errorContainer.classList.remove("hidden");
            resultHeading.textContent = "";
        } else {
            displayMeals(data.meals);
            resultHeading.textContent = `Search results for ${searchTerm}:`;
            searchInput.value = "";
        }

    } catch (error) {
        console.error("Error fetching data:", error);
        errorContainer.textContent = "Somthing went wrong please try later.";
        errorContainer.classList.remove("hidden");
    }

}

function displayMeals(mealsData) {
    meals.innerHTML = "";


    mealsData.forEach(meal => {

        meals.innerHTML += `
        <div class="meal" data-meal-id=${meal.idMeal}>
            <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
            <div class="meal-info">
            <h3 class='meal-title'>${meal.strMeal}</h3>
            ${meal.srtCategory ? `<div class='meal-category'>Category: ${meal.strCategory}</div>` : ""}
        </div>
    `;

    });

}


async function handleMealClick(event) {
    const mealElement = event.target.closest(".meal");
    if (!mealElement) return;

    const mealId = mealElement.getAttribute("data-meal-id");

    try {

        const response = await fetch(`${lookupURL}${mealId}`);
        const data = await response.json();


        console.log(data);

     

            if (data.meals && data.meals[0]) {
            const meal = data.meals[0];
            const ingredients = [];





    
            for (let i = 1; i <= 20; i++) {
                if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== "") {
                    ingredients.push({
                        ingredient: meal[`strIngredient${i}`],
                        measure: meal[`strMeasure${i}`]
                    });
                }
            }







            // display meal details
            mealDetailsContainer.innerHTML =
                `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="meal-details-img">

        <h2 class="meal-details-title">${meal.strMeal}</h2>
      
        
        <div class="meal-details-category">
          <span>${meal.strCategory || "Uncategorized"}</span>
        </div>
        <div class="meal-details-instructions">
          <h3>Instructions</h3>
          <p>${meal.strInstructions}</p>
        </div>
        <div class="meal-details-ingredients">
          <h3>Ingredients</h3>
          <ul class="ingredient-list">
            ${ingredients
                    .map(
                        (item) => `
              <li><i class="fas fa-check-circle"></i> ${item.measure} ${item.ingredient}</li>
            `
                    )
                    .join("")}
          </ul>
        </div>
        ${meal.strYoutube
                    ? `
          <a href="${meal.strYoutube}" target="_blank" class="youtube-link">
            <i class="fab fa-youtube"></i> Watch Video
          </a>
        `
                    : ""
                }
      `;



        }
        mealDetails.classList.remove("hidden");

    } catch (error) {
        console.error("Error fetching meal details:", error);
    }


}