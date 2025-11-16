
let countNumberUI = document.querySelector('#countNumber')
countNumberUI.innerHTML = 0;

let countNumber = 0
function decrease(){
    
    countNumber--
    countNumberUI.innerHTML = countNumber;
}
    function reset(){
    countNumber = 0
    countNumberUI.innerHTML = countNumber;
    }

function increase(){
        countNumber++
    countNumberUI.innerHTML = countNumber;
}