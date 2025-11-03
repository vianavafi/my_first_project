const btn = document.getElementsByClassName("btn");

function calc(operator) {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let result;

  switch (operator) {
    case "*":
      result = num1 * num2;
      break;

    case "+":
      result = num1 + num2;
      break;

    case "-":
      result = num1 - num2;
      break;

    case "/":
      result = num2 !== 0 ? num1 / num2  : "mathenatical ERROR!!" ;
  }

  document.getElementById("fa").innerText = result;
}

for (let i = 0 ; i < btn.length; i++){
    btn[i].addEventListener("click", function(){
        const op = this.innerText.trim() 
        calc(op)
    })
}


