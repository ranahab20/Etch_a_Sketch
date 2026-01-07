let result;
const container= document.querySelector(".container");
const divBtn=document.createElement("div");
divBtn.classList.add("divBtn"); 
const button=document.createElement("button");
button.classList.add("btn");
document.body.prepend(divBtn);
divBtn.appendChild(button)
button.textContent=("Start")

for(let i=0;i<256; i++){
    const newdiv=document.createElement("div");
    newdiv.classList.add("square");
    container.appendChild(newdiv);
}
const squares = document.querySelectorAll(".square");

divBtn.addEventListener("click",()=>{
  result =prompt("Enter the number of squares per side: ");
  if(result!==null && result<=100){
      container.innerHTML=" ";
  for(let i=0;i<Math.pow(result,2); i++){
    const newdiv=document.createElement("div");
    newdiv.classList.add("square");
    container.appendChild(newdiv);
}
}
else{
  alert("You can't append number more than 100 !");
}
})
container.addEventListener("mouseover", (e) => {
  if (e.target.classList.contains("square")) {
    e.target.style.border = "35px solid purple";
  }
});





