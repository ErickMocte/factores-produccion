const tarjetas = document.querySelectorAll(".tarjeta");

function mostrarTarjetas(){

tarjetas.forEach(tarjeta=>{

const posicion = tarjeta.getBoundingClientRect().top;

if(posicion < window.innerHeight - 100){
tarjeta.classList.add("visible");
}

});

}

window.addEventListener("scroll",mostrarTarjetas);

mostrarTarjetas();