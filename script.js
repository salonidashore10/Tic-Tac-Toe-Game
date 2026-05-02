let boxes=document.querySelectorAll(".boxes");
let win=document.querySelector("#win");
let msgContainer=document.querySelector(".msg-container");
let newBtn=document.querySelector("#newGameBtn");
let resetBtn=document.querySelector("#reset-btn");

let turnO=true;
let count=0;

const Draw=()=>{
    msgContainer.classList.remove("hide");
    win.innerText=`Match is DRAW `;
    console.log("Draw");
}

// this are patterns that decided the winner in this game
const winPatterns=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,5,8],[2,4,6],[3,4,5],[6,7,8]];

// this is for printing o and x when clicked
boxes.forEach((boxes) => {
    boxes.addEventListener("click",()=>{
        if(turnO){
            boxes.style.color="red";
            boxes.innerHTML="O";
            console.log("O");
            turnO=false;
        }
        else{
            boxes.style.color="blue";
            boxes.innerHTML="X";
            console.log("X");
            turnO=true;
        }
        count++;
        console.log(count);
        boxes.disabled=true;
        
        let isWinner=checkWinner();  // this function is used to check winner

        if(count===9 && !isWinner){
            Draw();
        }

    });
});

// boxes.addEventListener("click",()=>{
//     boxes.style.color="red";
// });

const resetGame=()=>{
    count=0;
    if(turnO===true){
        turnO=false;
    }
    else{
        turnO=true;
    }
    Enableboxes();
}

const Disabledboxes=()=>{
    boxes.forEach(boxes => {
        boxes.disabled=true;
    });
}

const Enableboxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerHTML="";
        msgContainer.classList.add("hide");
    }
}

const showWinner=(winner)=>{
    if(winner==="O"){
        // winner=winner.style.color="red";
        win.innerText=`Player 1 '${winner}' is winner `;
        console.log("Winner is Player 1 who is ",winner);
    }
    else{
        // winner=winner.style.color="blue";
        win.innerText=`Player 2 '${winner}' is winner `;
        console.log("Winner is Player 2 who is ",winner);
    }
    Disabledboxes();
    msgContainer.classList.remove("hide");
};

const checkWinner=()=>{
    for (let patterns of winPatterns) {
        let pos1Val=boxes[patterns[0]].innerText;
        let pos2Val=boxes[patterns[1]].innerText;
        let pos3Val=boxes[patterns[2]].innerText;
        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
            if(pos1Val===pos2Val && pos1Val===pos3Val){
                showWinner(pos1Val);
                return true;
            }
        }
    }
};

newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);