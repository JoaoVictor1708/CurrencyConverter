const subBtn = document.getElementById("subBtn")
const result = document.getElementById("result")
const valueInput = document.getElementById("valueInput")

valueInput.oninput = () => {
    valueInput.value = Number(valueInput.value)
}

subBtn.addEventListener("click",  event=>{
    event.preventDefault(event)
    const value = Number(document.getElementById("valueInput").value)
    const bfrCurrency = document.getElementById("bfrCurrencySelect").value
    const aftCurrency = document.getElementById("aftCurrencySelect").value
    if(bfrCurrency == "initialChosse"||aftCurrency == "initialChosse"||value == ""){
        alert("Preencha os dados corretamente")
    }
    else{
        correcyingValue(value, bfrCurrency, aftCurrency)
    }
})

function correcyingValue(value, bfrCurrency, aftCurrency){
    let locale
    let initialCurrency = 0
    let finalCurrency = 0
    switch(bfrCurrency){ //Pegar o local e taxa de conversão inicial
        case "brl":
        locale = "pt-br"
        initialCurrency = 1
        break
        case "usd":
        locale = "en-us"
        initialCurrency = 5.33
        break
        case "eur":
        locale = "es-es"
        initialCurrency = 6.25
        break
        case "jpy":
        locale = "ja-ja"
        initialCurrency = 0.036
        break
        case "cny":
        locale = "zh-ch"
        initialCurrency = 0.75
        break
        case "arg":
        locale = "es-ar"
        initialCurrency = 0.0036
        break
        case "gbr":
        locale = "en-gb"
        initialCurrency = 7.26
        break
        default:
        alert("Error")
        break
    }
    switch(aftCurrency){ //Pegar a taxa de conversão final
        case "brl":
        finalCurrency = 1
        break
        case "usd":
        finalCurrency = 5.33
        break
        case "eur":
        finalCurrency = 6.25
        break
        case "jpy":
        finalCurrency = 0.036
        break
        case "cny":
        finalCurrency = 0.75
        break
        case "arg":
        finalCurrency = 0.0036
        break
        case "gbr":
        finalCurrency = 7.26
        break
        default:
        alert("Error")
        break
    }
    //Multiplicar o valor pela taxa inicial e dividir pela taxa final
    aftCurrency = aftCurrency.toUpperCase()
    bfrCurrency = bfrCurrency.toUpperCase()
    let comparingCurrency
    if(initialCurrency !== 1){
        comparingCurrency = `1${bfrCurrency} = ${initialCurrency/finalCurrency}${aftCurrency}`
        value = (value*initialCurrency/finalCurrency)
    }
    else{
        comparingCurrency = `1${aftCurrency} = ${finalCurrency}${bfrCurrency}`
        value = (value*finalCurrency/initialCurrency)
    }
    value = value.toLocaleString(`${locale}`, { //Pegar a lingua nativa da moeda que será convertida
        style:"currency",
        currency: `${aftCurrency}` //Nome da moeda "usd, brl..."
    })
    
    result.classList.remove("hidden")
    subBtn.classList.add("subBtnSpaceBottom")
    result.innerHTML = `<p>${comparingCurrency}</p>
    <h2>${value}<h2>`
}