const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = function(){

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

themeBtn.innerHTML="☀️";

}else{

themeBtn.innerHTML="🌙";

}

}

document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Demo only. No information has been submitted.");

});
