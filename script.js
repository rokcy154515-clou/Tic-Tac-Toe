const boxes = document.querySelectorAll('.box')
const msgContainer=document.querySelector('.msg-container')
const msg=document.querySelector('#msg')
let turn0=true
let count=0
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]
function resetGame(){
    turn0=true
    count=0
    enableBoxes()
    msgContainer.classList.add('hide')
}
function turn(box){
    if(turn0){
        box.innerHTML='O'
        turn0=false
    }
    else{
        box.innerHTML='X'
        turn0=true
    }
    box.disabled=true;
    count++;
    const isWinner=CheckWinner();
    if(count==9 && !isWinner){
        gameDraw();
    }
}
function gameDraw(){
    msg.innerHTML='Game was a Draw'
    msgContainer.classList.remove('hide')
    disableBoxes()
}
function enableBoxes(){
    for(let box of boxes){
        box.disabled=false
        box.innerHTML=""
    }
}
function showWinner(winner){
    msg.innerHTML=`Congratulations,Winner is ${winner}`
    msgContainer.classList.remove('hide')
    disableBoxes()
}
function CheckWinner(){
    for(let pattern of winPatterns){
        let pos1val=boxes[pattern[0]].innerHTML
        let pos2val=boxes[pattern[1]].innerHTML
        let pos3val=boxes[pattern[2]].innerHTML
        if(pos1val!="" && pos2val!="" && pos3val!=""){
            if(pos1val===pos2val && pos2val===pos3val){
                showWinner(pos1val)
                return true
            }
        }
    }
}
function disableBoxes(){
    for(let box of boxes){
        box.disabled=true
    }
}
