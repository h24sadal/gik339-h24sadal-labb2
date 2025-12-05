
// Jag använde ChatGpt för att justera koden. Jag hade också problem med checkboxen divStyle för den hade ingen funktion utan knappen som ändrade färgen vilket var fel. Med hjälp av ChatGPT har lyckas fixa den.    
// Hämta element
const checkbox = document.getElementById("divStyle");
const textfields = document.getElementsByClassName("textfield");
const removeButton = document.querySelector("#removeBtn");
const resultDiv = document.querySelector("#resultDiv");

// Textfält event
function handleTextEvent(e) {
    console.log("Event från:", e.target);
    if (e.target.name === "content") {
        resultDiv.innerHTML = e.target.value; // Uppdaterar samma div
    }
}

// Checkbox event
checkbox.addEventListener("change", function() {
    const colorValue = document.getElementById("color").value;
    resultDiv.style.backgroundColor = colorValue; // Ändrar samma div
    console.log("Bakgrundsfärg ändrad till:", colorValue);
});

// Koppla textfält till funktionen
for (let field of textfields) {
    field.addEventListener("input", handleTextEvent);
}

// Knappen tar bort div
removeButton.addEventListener("click", function() {
    resultDiv.remove();
    console.log("Div-elementet togs bort");
});
