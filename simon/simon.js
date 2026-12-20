let userSequence=[];
let gameSequence=[];
let btns=["yellow","red","green","blue"];
let level=0;
let started=false;
let h2= document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game started");
        started=true;
        levelUp();
    }
});
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}
function levelUp() {
    userSequence=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*4);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    
    gameSequence.push(randColor);
    console.log(gameSequence);
    gameFlash(randBtn);
}
let hs=0;
function checkAnswer(idx){
    if(userSequence[idx]===gameSequence[idx]){
        if(userSequence.length===gameSequence.length){
            setTimeout(levelUp,200);

        }
    }else{
        if(level > hs){
        hs = level;
        }
        h2.innerHTML=`Game Over! Your score is ${level} and High Score is ${hs}<br> Press any key to restart`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
function btnPress(){
    
    let btn=this;
    userFlash(btn);
    
    let userColor=btn.getAttribute("id");
    userSequence.push(userColor);
    checkAnswer(userSequence.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for( let btn of allBtns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    gameSequence=[];
    userSequence=[];
    level=0;
}
