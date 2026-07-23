document.getElementById('whatsappForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue

    // 1. Obtener los valores ingresados por el usuario
    const nombre = document.getElementById('name').value.trim();
    const asunto = document.getElementById('subject').value.trim();
    const mensaje = document.getElementById('message').value.trim();

    // 2. Tu número de WhatsApp configurado (código de país 51 + número)
    const telefono = "51998255450";

    // 3. Formatear el mensaje con negritas válidas para WhatsApp (*texto*)
    const textoMensaje = 
        "¡Hola! Tengo una consulta desde su Portafolio Web 🚀\n\n" +
        "👤 *Nombre:* " + nombre + "\n" +
        "📋 *Asunto:* " + asunto + "\n\n" +
        "💬 *Mensaje:*\n" + mensaje;

    // 4. Codificar el texto para que sea válido dentro de una URL
    const textoCodificado = encodeURIComponent(textoMensaje);

    // 5. Construir la URL oficial de la API de WhatsApp
    const urlWhatsApp = `https://wa.me/${telefono}?text=${textoCodificado}`;

    // 6. Abrir WhatsApp en una nueva pestaña sin cerrar tu portafolio
    window.open(urlWhatsApp, '_blank');
});