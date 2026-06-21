const btn = document.querySelector(".start");
const container= document.querySelector(".container");
let i;
let squareSize;


btn.addEventListener("click",()=>{
 
container.innerHTML="";

let n = parseInt(prompt("Enter the no of squares per side (max 100)"));

if(n<=100){
squareSize = 592/n;

for(i=0;i<n*n;i++){
const box = document.createElement("div");
container.appendChild(box);

  box.style.height = squareSize+ "px";
  box.style.width = squareSize+ "px";

box.addEventListener('mouseenter',()=>{
  box.style.background = "linear-gradient(to right, #eee017, #e77b32)";
});
}
}

else {
  alert("Invalid entry. Try entering less than or equals 100");
}

});