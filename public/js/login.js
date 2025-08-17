const othersLogin =document.querySelector(".others-login");
function CreateOthersLogin(){
const platforms = [
{name:"Google", imgSrc: "images/google.svg"},
{name:"Facebook", imgSrc: "images/fb.svg"},
{name:"Apple", imgSrc: "images/apple.svg"},
{name:"Number", imgSrc:"images/phone.svg"}


]

platforms.forEach(platforms =>{


const othersBtn = document.createElement("div");
othersBtn.classList.add("others-btn","flex","align-flex");

let imgTag= platforms.imgSrc ? `<img src = "${platforms.imgSrc}"  alt="${platforms.name}">`:''

othersBtn.innerHTML=`
${imgTag}
<span> <span class="spanOfcontiune">Continue with </span> ${platforms.name}</span>
`
othersLogin.appendChild(othersBtn);
});

} 
CreateOthersLogin();