createBoard();
const winBox = document.getElementById("winBox");
const tiles = document.querySelectorAll(".tiles");
const score = document.getElementById("score");
let playerTurn = true;
const createGrid = (size = 10) => Array.from({ length: size }, () => Array(size).fill(0));
let playerPieces = createGrid();
let playerAttacks = createGrid();
let computerPieces = createGrid();
let computerAttacks =createGrid();

let count = 0;
let ships = ["tomato", "blue", "green", "orange", "yellow"];
let rotation = 0
let shipsSunk_PLAYER = 0;
let shipsSunk_COMPUTER = 0;

startComputer();
document.addEventListener('keydown', (event) =>{
    if (event.key == "z"){rotation = 1;}
    if (event.key == "c"){rotation = 0;}
});

tiles.forEach((tile, index) => {
    tile.addEventListener('click', (event) => {
        const row = Math.floor((index) / 10);
        const column = index % 10;
        if (count < 5){
            if (playerPieces[row][column] == 0){
                if (count == 0){
                    if (placePiece(2, count + 1, ships[count], index, playerPieces, rotation)) count++;
                }
                else if (count == 1){
                    if (placePiece(3, count + 1, ships[count], index, playerPieces, rotation)) count++;
                }
                else if (count == 2){
                    if (placePiece(3, count + 1, ships[count], index, playerPieces, rotation)) count++;
                }
                else if (count == 3){
                    if (placePiece(4, count + 1, ships[count], index, playerPieces, rotation)) count++;
                }
                else if (count == 4){
                    if (placePiece(5, count + 1, ships[count], index, playerPieces, rotation)) count++;
                }
            }
        }
        else if (playerTurn && playerAttacks[row][column] == 0){
            if (computerPieces[row][column] != 0){
                event.target.textContent = "O";
                playerAttacks[row][column] = 2;
                checkSunk(computerPieces[row][column], computerPieces, playerAttacks);
            }
            else{
                event.target.textContent = "X";
                playerAttacks[row][column] = 1;
            }
            computerBasic();
        }
    });
});

function placePiece(size, type, color = "hsla(0, 0%, 30%, 0.7)", index, array, rotation){
    const row = Math.floor(index / 10);
    const column = index % 10;
    if (rotation == 0 && row > size - 2 && canPlace(size, row, column, array, true)){
        for (let i = 0; i < size; i++){
            array[row - i][column] = type;
            tiles[index - (10 * i)].style.backgroundColor = color;
        }
    }
    else if (rotation == 1 && column > size - 2 && canPlace(size, row, column, array, false)){
        for (let i = 0; i < size; i++){
            array[row][column - i] = type;
            tiles[index - i].style.backgroundColor = color;
        }
    }
    else{
        return false;   
    }
    return true;
}
function canPlace(size, row, column, array, vertical){
    for (let i = 0; i < size; i++){
        const r = vertical ? row - i : row;
        const c = vertical ? column : column - i;
        if (array[r][c] != 0) return false;
    }
    return true;
}

function createBoard(){
    const container = document.getElementById("container");
    for (let i = 0; i < 100; i++){
        const tile = document.createElement("div");
        tile.classList.add("tiles");
        container.appendChild(tile);
    }
}
/* 
"#66B2B2"
"#00A3A3"
"#008080"
"#306263"
"#014D4E"
*/
function startComputer(){
    while (!placePiece(2, 1, undefined, Math.floor(Math.random() * 100), computerPieces, Math.floor(Math.random() * 2))){}
    while (!placePiece(3, 2, undefined, Math.floor(Math.random() * 100), computerPieces, Math.floor(Math.random() * 2))){}
    while (!placePiece(3, 3, undefined, Math.floor(Math.random() * 100), computerPieces, Math.floor(Math.random() * 2))){}
    while (!placePiece(4, 4, undefined, Math.floor(Math.random() * 100), computerPieces, Math.floor(Math.random() * 2))){}
    while (!placePiece(5, 5, undefined, Math.floor(Math.random() * 100), computerPieces, Math.floor(Math.random() * 2))){}
}
function computerBasic(){
    let row;
    let column;
    let getMiddleBiasedPos = () => {
        const soften = (r) => 
            0.5 + (r < 0.5 ? -1 : 1) * Math.pow(Math.abs(r - 0.5) * 2, 1.5) / 2;
        row = Math.floor(soften(Math.random()) * 10);
        column = Math.floor(soften(Math.random()) * 10);

    };
    getMiddleBiasedPos();
    while (computerAttacks[row][column] != 0)
        getMiddleBiasedPos();

    const index = (row * 10) + column;
    if (playerPieces[row][column] == 0){
        tiles[index].style.border = "5px solid black";
        computerAttacks[row][column] = 1;
    }
    else{
        tiles[index].style.border = "5px solid red";
        computerAttacks[row][column] = 2;
    }
    checkSunk(playerPieces[row][column], playerPieces, computerAttacks);
    playerTurn = true;
}
function checkSunk(type, arrayPieces, arrayAttacked){
    let count = 0;
    arrayPieces.forEach((rowArray, row) => {
        rowArray.forEach((element, column) => {
            if (element == type && arrayAttacked[row][column] != 0){
                count++;
            }
        });
    });
    const countOccurrences = (arr, target) => 
        arr.flat().filter(item => item === target).length;

    if (count == countOccurrences(arrayPieces, type) && arrayAttacked == playerAttacks){
        shipsSunk_PLAYER++;
        document.getElementById("com").textContent = `Ships Sunk: ${shipsSunk_PLAYER}`;
    }
    else if(count == countOccurrences(arrayPieces, type)){
        shipsSunk_COMPUTER++;
        document.getElementById("you").textContent = `Your Ships Sunk: ${shipsSunk_COMPUTER}`;
    }
    if (shipsSunk_PLAYER == 5){
        displayWin("PLAYER WINS");
    }
    else if (shipsSunk_COMPUTER == 5){
        displayWin("COMPUTER WON");
    }
}
function displayWin(winMessage){
    winBox.style.display = 'flex';
    winBox.textContent = winMessage;
}
function reset(){
    playerPieces = createGrid();
    playerAttacks = createGrid();
    computerPieces = createGrid();
    computerAttacks =createGrid();
    count = 0;
    rotation = 0
    shipsSunk_PLAYER = 0;
    shipsSunk_COMPUTER = 0;
    winBox.style.display = 'none';
    tiles.forEach(element => {
        element.style.backgroundColor = "hsla(0, 0%, 30%, 0.7)";
        element.style.border = "none";
        element.textContent = "";
    });
    startComputer();
    
}