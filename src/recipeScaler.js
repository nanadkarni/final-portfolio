const baseRecipe = {
    flour: 74.5,
    baking_powder: 0.25,
    salt: 0.25,
    butter: 57.5,
    sugar: 74.5,
    egg: 0.25,
    vanilla: 0.5
};

async function sendRecipeScale(){
    const form = document.getElementById("scaler");
    const statusZone = document.getElementById("status-zone")
    form.addEventListener('submit', async function (event){
        event.preventDefault();
        statusZone.textContent="Loading Ingredients...";
        let quantity = form.elements.servings.valueAsNumber;
        try{
            const response = await fetch("https://api.oq-134b.site/validate-inputs",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ inputs: { servings: quantity } }),
            });
            if (!response.ok){
                throw new Error("HTTP Error "+ response.status);
            }
            const result = await response.json();
            console.log("Validation result:", result);
            if (!Number.isFinite(quantity)) {
                statusZone.textContent= "that isn't a valud number of servings!";
                throw new Error("invalid servings");
            }
            if (!(quantity>=5)){
                statusZone.textContent = "Please make at least 5 cookies!"
            }
            else{
                statusZone.textContent="Here we are!";
                const ingredientsZone = document.getElementById('ingredients');
                const multiplier = quantity/5;
                ingredientsZone.innerHTML =  `
                    <h2>Ingredients</h2>
                    <ul>
                        <li>${baseRecipe.flour * multiplier}g Flour</li>
                        <li>${baseRecipe.baking_powder * multiplier}tsp Baking Powder</li>
                        <li>${baseRecipe.salt * multiplier}tsp Salt</li>
                        <li>${baseRecipe.butter * multiplier}g Butter</li>
                        <li>${baseRecipe.sugar * multiplier}g Sugar</li>
                        <li>${baseRecipe.egg * multiplier}g Eggs</li>
                        <li>${baseRecipe.vanilla * multiplier}tsp Vanilla Extract</li>
                    </ul>
`               ;
                }
        }catch(error){
            console.error(error);
            statusZone.textContent = "Unfortunately, the scaler isn't working at the moment, or you put an invalid number. Anyways, here is the recipe for 20 Cookies"
        }
    });
}
sendRecipeScale();