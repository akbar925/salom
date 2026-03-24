let item = document.getElementById('item')
let button = document.getElementById('button')
let input = document.getElementById('input')
let list = document.getElementById('list')
let temp = document.getElementById('template')

button.addEventListener('click',() =>{
    let malumot = input.value.trim()
    if(malumot === "" ) return;
    const nusxa = temp.content.cloneNode(true);
    const textSpan = nusxa.querySelector(".matn")
    console.log(textSpan);
    
    textSpan.innerText = malumot;
    list.appendChild(nusxa)
});
list.addEventListener('click', (narsa)=>{
    if( narsa.target.className=='ochirish'){
let uchrish = narsa.target.parentElement
uchrish.parentElement.remove()
    }
    else if(narsa.target.className =='matn'){
        narsa.target.style.textDecoration = 'line-through'
    }
})

