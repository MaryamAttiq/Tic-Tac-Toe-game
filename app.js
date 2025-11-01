//access the boxes
let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");

//To acces these : 
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");

//player turn
let turnO = true; //playerX,playerO

//winning patterns :we use arrays

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6 ,7, 8],
];

//button function after clickable:

boxes.forEach((box) => {
    box.addEventListener("click",()=>{

        if (turnO){
            //playerO
            box.innerText = "O";
            turnO = false;
        }
        else{
            //PlayerX
            box.innerText = "X";
            turnO =true;
        }
        //for not to change the value again.
        box.disabled = true;
        checkWinner();
    }); 
});

//disabled button,if one winner so not run more 
const disabledBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
};

//enabled boxes
const enabledBoxes = () => {
    for(let box of boxes) {
        box.enabledBoxes = true;
        box.innerText = ""; 
    }
};

 
//show winner
const showWinner = (winner) =>{
    msg.innerText =`Congratulations ,Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledBoxes();
};

//pattern of win array
const checkWinner = ()=>{
    for( let pattern of winPatterns) {

        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
      
        //check empty value
       if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
        //check winner condition and winner value
        if(pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val);
        }
       }
    }
};
 
//reset game functions ,we can call it first

const resetGame = () => {
    turnO = true;
    enabledBoxes();
    msgContainer.classList.add("hide");
};

//now to add the eventlistener
 newGameBtn.addEventListener("click" , resetGame);
 resetBtn.addEventListener("click" , resetGame);





