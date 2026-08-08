video.addEventListener("click",()=>{

status.innerHTML="✅ Rosto detectado!";

status.style.color="#00FF88";

botao.disabled=false;

// Faz os ícones brilharem

document.querySelectorAll(".background-icons span").forEach(icon=>{

icon.style.opacity=".5";

icon.style.textShadow=`
0 0 15px #00B7FF,
0 0 35px #00B7FF,
0 0 70px #00B7FF`;

});

setTimeout(()=>{

document.querySelectorAll(".background-icons span").forEach(icon=>{

icon.style.opacity=".12";

});

},1200);

});