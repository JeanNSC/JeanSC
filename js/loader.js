// =========================================
// LOGICA DE LA PANTALLA DE CARGA
// =========================================

const tiempoInicio = Date.now();

window.addEventListener('load', function() {
    const tiempoActual = Date.now();
    const tiempoTranscurrido = tiempoActual - tiempoInicio;
    
    const tiempoMinimo = 3000; 
    
    const tiempoRestante = Math.max(0, tiempoMinimo - tiempoTranscurrido);

    setTimeout(function() {
        const loader = document.getElementById('pantalla-carga');
        
        // 1. Iniciamos la animación de desvanecimiento
        loader.classList.add('oculto');
        
        // 2. NUEVO: Devolvemos la barra de desplazamiento y permitimos hacer scroll
        document.body.classList.remove('sin-scroll');
        
        // 3. Eliminamos el div del fondo
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); 
        
    }, tiempoRestante);
});