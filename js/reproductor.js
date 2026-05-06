function redimensionaBarra()
{
	if(!medio.ended)
	{
		var total=parseInt(medio.currentTime*maximo / medio.duration);
		progreso.style.width=total+'px';
	}
	else
	{
		progreso.style.width='0px';
		play.value='\u25BA';
		window.clearInterval(bucle);
	}
}

function desplazarMedio(e)
{
	if(!medio.paused && !medio.ended)
	{
		var ratonX=e.pageX-barra.offsetLeft;
		var nuevoTiempo=ratonX*medio.duration/maximo;
		medio.currentTime=nuevoTiempo;
		progreso.style.width=ratonX+'px';
	}
}

function accionPlay()
{
	if(!medio.paused && !medio.ended) 
	{
		medio.pause();
		play.value='\u25BA';
		window.clearInterval(bucle);
	}
	else
	{
		medio.play();
		play.value='||';
		bucle=setInterval(redimensionaBarra, 1000);
	}
}

function iniciar() 
{
	reiniciar = document.getElementById('reiniciar');
	retrasar = document.getElementById('retrasar');
	adelantar = document.getElementById('adelantar');
	silenciar = document.getElementById('silenciar');
	menosVolumen = document.getElementById('menosVolumen');
	masVolumen = document.getElementById('masVolumen');

	reiniciar.addEventListener('click', reiniciarVideo, false);
	retrasar.addEventListener('click', retroceder, false);
	adelantar.addEventListener('click', avanzar, false);
	silenciar.addEventListener('click', muteAudio, false);
	menosVolumen.addEventListener('click', bajarVolumen, false);
	masVolumen.addEventListener('click', subirVolumen, false);

	maximo=700;
	
	medio=document.getElementById('medio');
	barra=document.getElementById('barra');
	progreso=document.getElementById('progreso');
	play=document.getElementById('play');
    /* obtener los objetos del resto de elementos necesarios */
	
	play.addEventListener('click', accionPlay, false);
	/* crear los manejadores de eventos para el resto de botones */

	barra.addEventListener('click', desplazarMedio, false);
}

function reiniciarVideo() {
  medio.currentTime = 0;
  medio.play();
  play.value = '||';
}

function retroceder() {
  medio.currentTime = Math.max(0, medio.currentTime - 5);
}

function avanzar() {
  medio.currentTime = Math.min(medio.duration, medio.currentTime + 5);
}

function muteAudio() {
  if (medio.muted) {
    medio.muted = false;
    silenciar.value = "silenciar";
  } else {
    medio.muted = true;
    silenciar.value = "escuchar";
  }
}

function bajarVolumen() {
  if (medio.volume > 0.1) {
    medio.volume -= 0.1;
  }
}

function subirVolumen() {
  if (medio.volume < 1) {
    medio.volume += 0.1;
  }
}

window.addEventListener('load', iniciar, false);