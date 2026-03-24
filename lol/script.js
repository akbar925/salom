let qahramon = document.getElementById('qahramon')
let next = document.getElementById('next')
let list = document.querySelectorAll('#list li  ')
let nomer = document.querySelectorAll('.nomer ')
let orqaFon = document.querySelector('.center')
let info =document.querySelector('.malumot')
let malumotlar = [
    {
        rang: "#CF2901",
        orqaFon: "linear-gradient(#F63E00,#820000)",
        qahramon: "./ironman 2.svg",
        malumot: "./TEXT.svg",
    },
    {
        rang: "#0D4DAE",
        orqaFon: "linear-gradient(#030546,#0D4DAE)",
        qahramon: "./captain america 1.svg",
        malumot: "./TEXT (1).svg",
    },
    {
        rang: "#F63E00",
        orqaFon: "linear-gradient(#CC0B0B,#580000)",
        qahramon: "./spiderman 1.svg",
        malumot: "./TEXT (2).svg",
    },
    {
        rang: "#2B6E2D",
        orqaFon: "linear-gradient(#14A926,#2B6E2D)",
        qahramon: "./hulk 1.svg",
        malumot: "./TEXT (3).svg",
    },
    {
        rang: "#FE0554",
        orqaFon: "linear-gradient(#FF021C,#580000)",
        qahramon: "./deadpool 1.svg",
        malumot: "./TEXt (4).svg",
    },
]

let HozirgiIndex = 0;
function Almashtirish(index){
    let bitta = malumotlar[index]
    qahramon.src = bitta.qahramon
  orqaFon.style.backround = bitta.orqaFon
  info.src = bitta.malumot
  
}
list.forEach((li,index)=>{
    li.addEventListener('click',()=>{
        HozirgiIndex = index    
        Almashtirish(HozirgiIndex)
    })
})