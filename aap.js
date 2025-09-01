let cells = document.querySelectorAll('.cell');
let resetButton = document.getElementById('reset');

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

cells.forEach(cell => {  // Add click event listener to each cell
    cell.addEventListener("click", () => {

        if(turnO){
            cell.innerText = "O";
        turnO = false; //  o ke bad  flase ho jayga//
        } else {
            cell.innerText = "X";
            turnO = true;  // x ke bad true ho jayga//
        }
    cell.ariaDisabled = true; // ek bar click karne ke bad disable ho jayga//    
    });
    
});
