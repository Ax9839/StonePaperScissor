let userscore = 0;
let compscore = 0;
let coinput;
let usinput;

let gencompchoice =()=>{
    let arr = ["Stone","Paper","Scissor"];
     n=Math.floor(Math.random()*3)
    return arr[n];
}
let result;
let playgame =(user)=>{
    let compchoice =gencompchoice();
    coinput=compchoice;
    usinput=user;
    if (user==compchoice){ result="Game Draw" }
    if(user=="Stone"){ if(compchoice=="Paper"){result="You lose"; compscore+=1;}if(compchoice=="Scissor"){result="You win";userscore+=1}}
    if(user=="Paper"){ if(compchoice=="Stone"){result="You win";userscore+=1}if(compchoice=="Scissor"){result="You lose";compscore+=1;}}
    if(user=="Scissor"){ if(compchoice=="Paper"){result="You win";userscore+=1}if(compchoice=="Stone"){result="You lose";compscore+=1;}}

}
let userinput;
let img = document.querySelectorAll(".img")
let message = document.getElementById("message");
let uscore = document.getElementById("uscore");
let cscore = document.getElementById("cscore");
let uinput = document.getElementById("uinput");
let cinput = document.getElementById("cinput");
img.forEach((imgs)=>{
    imgs.addEventListener("click",()=>{ userinput=imgs.getAttribute("Id");console.log(userinput)
        playgame(userinput); message.innerText = result; uscore.innerText=userscore; cscore.innerText=compscore;
        uinput.innerText=usinput; cinput.innerText=coinput;
     })
})