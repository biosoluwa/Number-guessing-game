let low = 1
let high = 100

let computerNumber = Math.floor( Math.random() * (high-low +1)) + low
const buttonElm =  document.getElementById("button-elm")
const resetButton = document.getElementById("reset-button")
const inputElm =  document.getElementById("input-elm")
const displayResult = document.getElementById("display-result")
let keepScore = 0


buttonElm.addEventListener('click', compareNumbers)
resetButton.addEventListener('click', function(){
     displayResult.innerHTML = ""
     low = 1
     high = 100
     computerNumber = Math.floor( Math.random() * (high-low + 1)) + low
     document.getElementById("list").innerHTML = `` 
     keepScore = 0
     inputElm.disabled = false
     buttonElm.disabled = false
}
)

function compareNumbers(){
    keepScore++
    if(keepScore >= 10){
        displayResult.textContent = "Game Over"
          inputElm.disabled = true
                    buttonElm.disabled = true
    }else{
        if(inputElm.value){
            if(Number(inputElm.value) > computerNumber){
                displayResult.textContent = "Too high"
                high = Number(inputElm.value)
            }else if(Number(inputElm.value) < computerNumber){
                    displayResult.textContent = "Too low"
                    low = Number(inputElm.value)
            }else{
                    displayResult.innerHTML = `<p>Correct!</p>
                                            <p>You attempted this ${keepScore} times</p>
                                            `
                    inputElm.disabled = true
                    buttonElm.disabled = true

            }
            document.getElementById("list").innerHTML += `<li>${inputElm.value}</li>`
            inputElm.value = ""
        }else{
            displayResult.textContent = "Please enter a number"
        }
    }
}
