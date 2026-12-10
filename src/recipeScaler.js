async function sendRecipeScale(){
    const form = document.getElementById("scaler");
    const statusZone = document.getElementById("status-zone")
    form.addEventListener('submit', async function (event){
        event.preventDefault();
        statusZone.textContent="Loading...";
        const formData = new FormData(form);
        const inputs = Object.fromEntries(formData.entries());
        //data.servings = Number(data.servings);
        try{
            const response = await fetch("https://api.oq-134b.site/validate-inputs",{
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({inputs})
            });
            if (!response.ok){
                throw new Error("HTTP Error "+ response.status);
            }
            const result = await response.json();
            console.log("Validation result:", result);
            statusZone.textContent="Here we are!";
        }catch(error){
            console.error(error);
        }
    });
}
sendRecipeScale();