let cells = document.querySelectorAll('.cell');
let resetButton = document.getElementById('reset');
let messageContainer = document.querySelector('.msg-container');
let messageText = document.getElementById('msg');
let newGameButton = document.getElementById('new-btn');


let turnO = true;   // sabse pehle player ka turn

let winning = [   // winning combinations
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

const resetGame = () => {  // game reset karne ke liye function//
    turnO = true; // game reset hone ke bad o ka turn hoga//
    enableCells(); // sabhi cells ko enable karne ke liye function call//
    messageContainer.classList.add('hide'); // hide the message container
};
const newGame = () => {  // new game start karne ke liye function//
    resetGame(); // game reset karne ke liye function call//
};


cells.forEach(cell => {  // Add click event listener to each cell
    cell.addEventListener("click", () => {

        if(turnO){
            cell.innerText = "O";
            cell.style.color = "#e41e5a";
        turnO = false; //  o ke bad  flase ho jayga//
        } else {
            cell.innerText = "X";
            cell.style.color = "#191913";
            turnO = true;  // x ke bad true ho jayga//
        }
    cell.ariaDisabled = true; // ek bar click karne ke bad disable ho jayga//    

    checkWinner();
    });


    
});


let disableCells = () => { // sabhi cells ko disable karne ke liye function//
    for(let cell of cells) {
        cell.ariaDisabled = true;
    }
};

let enableCells = () => { // sabhi cells ko enable karne ke liye function//
    for(let cell of cells) {
        cell.ariaDisabled = false;
        cell.innerText = ""; // reset the cell text
    }
};

let showwinner = (winner) => { // winner show karne ke liye function//
    messageText.innerText = `Congratulations! Player ${winner} wins!`; // show the winner message
    messageContainer.classList.remove('hide'); // show the message container
};




const checkWinner = () => {// winner check karne ke liye function//
    for (let pattern of winning) {
        let pos1val = cells[pattern[0]].innerText;
        let pos2val = cells[pattern[1]].innerText;
        let pos3val = cells[pattern[2]].innerText;
         if(pos1val!="" && pos2val!="" && pos3val!="") {
            if(pos1val == pos2val && pos2val == pos3val) {


                disableCells(); // sabhi cells ko disable karne ke liye function call//

                showwinner(pos1val);// winner show karne ke liye function call//
        
            }
        }
    }
};

resetButton.addEventListener('click', resetGame); // reset button click event listener//
newGameButton.addEventListener('click', newGame); // new game button click event listener//