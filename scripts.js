const inputNumber = document.querySelector("#input-number")
const btn = document.querySelector("#btn")
const text = document.querySelector("#text")
const inputValue = document.querySelectorAll('[data-role="input"]')
const outputValue = document.querySelectorAll('[data-role="output"]')

btn.addEventListener("click", function () {
    let input = inputNumber.value;
    // Controllo che l'inserimento dell'input sia corretto
    if (input.length > 0 && input.length < 4) {
        // Salvataggio del valore immesso dall'utente
        input = Number(inputNumber.value)
        // Scrittura del valore dell'utente nell'applicazione
        for(let i =0; i < inputValue.length; i++) {
            inputValue[i].textContent = input
        }        
        // Esecuzione del calcolo delle unita di misura
        calculateConversion()
        // Pulizia della scritta nell'input dopo il click del bottone
        inputNumber.value = ""
    } else {
        // Azzeramento di tutto nel caso di inserimento dati errati
        input = ""
        inputNumber.value = ""
    }

    function calculateConversion() {
        const unitsConversion = [
            {feet: 0.3048},
            {meters: 3.28084},
            {gallons: 0.264172},
            {liters: 3.78541},
            {pounds: 2.20462},
            {kilos: 0.453592}
        ]

        for(let i = 0; i < unitsConversion.length; i++) {
            // Salvataggio di un oggetto che si trova nell'array
            const unitObj = unitsConversion[i]
            // Salvataggio della prima chiave. Object.key ha restituito un array di chiavi
            const key = Object.keys(unitObj)[0]
            // Salvataggio del valore della chiave tramite []
            const value = unitObj[key]
            // Display in app
            outputValue[i].textContent = (value * input).toFixed(3)
            
        }
    }
})
