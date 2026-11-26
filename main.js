let xp = document.querySelector("#xp");
let rank = document.querySelector("#rank");
let Wtoken = document.querySelector("#Wtoken");
let crystal = document.querySelector("#crystal");
let XPvalue = 0;
let Wtokenvalue = 0;
let crystalvalue = 0;


xp.textContent= XPvalue;
Wtoken.textContent= Wtokenvalue;
crystal.textContent= crystalvalue;

const play = document.querySelector("#yellow");
const mainpage = document.querySelector("#mainpage");
const battle = document.querySelector("#battlepage");
const ground = document.querySelector("#ground");


let biome = 1;


play.addEventListener("click",() =>{
        mainpage.style.display = "none";
        battle.style.display ="block"
        
        
        if(biome == 1){
            ground.style.backgroundImage = "url(https://opengameart.org/sites/default/files/grass_block.png)";
            battle.style.backgroundImage =" url(https://wallpaperaccess.com/full/164553.png)"
           
        }
        
        
});

const playerA = document.querySelector("#playera");
const arrowleft = document.querySelector("#arrow1");
const arrowright = document.querySelector("#arrow2");


let X = 0

arrowright.addEventListener('click',() =>{
    if(X == 0){
        X++
    }else if(X == 1){
        X++
    }else if(X == 2){
        X++
    }else if(X == 3){
        X++
    }else if(X == 4){
        X++
    }
    console.log(X)
})
arrowleft.addEventListener('click',() =>{  
    if(X == 1){
        X--
    }else if(X == 2){
        X--
    }else if(X == 3){
        X--
    }else if(X == 4){
        X--
    }else if(X == 5){
        X--
    }
    console.log(X)
})
setInterval(()=>{
    if (X == 0){
        playerA.style.transform ="translate(-8vw)"
    }else if(X == 1){
        playerA.style.transform = "translate(9vw)"
    }else if(X == 2){
        playerA.style.transform = "translate(26vw)"
    }else if(X == 3){
        playerA.style.transform ="translate(43vw)"
    }else if(X == 4){
      playerA.style.transform ="translate(60vw)"
    }else if(X == 5){
      playerA.style.transform ="translate(77vw)"
    }
},10)



