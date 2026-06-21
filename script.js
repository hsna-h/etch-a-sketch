const container= document.querySelector(".container");

let i;

for(i=0;i<256;i++){
const box = document.createElement("div");
container.appendChild(box);

box.addEventListener('mouseenter',()=>{
  box.style.backgroundColor = 'orange';
});

}