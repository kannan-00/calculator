const currentInput = document.querySelector('.current-input')
const result = document.querySelector('.result')

function addValue(getValue){
  currentInput.textContent += getValue 
}

function clearDisplay() {
   currentInput.textContent = "";
   result.textContent = "";
}

function deleteValue(){
 currentInput.textContent = currentInput.textContent.slice(0, currentInput.textContent.length-1)
}

function evaluateValue() {
  try{
  const evalResult = eval(currentInput.textContent)
  result.textContent = evalResult   
} catch{
  result.textContent = "Error"
}
}

