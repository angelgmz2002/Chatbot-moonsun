function enviarMensaje(){

    let input = document.getElementById("mensaje");

    let chat = document.getElementById("chat");

    let mensaje = input.value;

    if(mensaje == ""){
        return;
    }

    // MENSAJE USUARIO

    chat.innerHTML += `
        <div class="mensaje usuario">
            ${mensaje}
        </div>
    `;

    let respuesta = "";

    let texto = mensaje.toLowerCase();

    // RESPUESTAS BOT

    if(texto.includes("hola")){

        respuesta = "¡Hola! 🌙 Bienvenido a Moonsun 🍭";
    }
    else if(texto.includes("buenas")){

        respuesta = "¡Hola! 🌙 Bienvenido a Moonsun 🍭";
    }
    else if(texto.includes("venden")){

        respuesta = "En Moonsun nos dedicamos a la venta de paletas artesanales, están super ricas ¿Las has probado?";
    }
    else if(texto.includes("sabores")){

        respuesta = "Tenemos mango 🥭, tamarindo 🌶️, sandía 🍉 y chamoy explosivo 🔥";
    }
    else if(texto.includes("envios")){

        respuesta = "Hacemos envios sin costo en la CDMX, para el resto de la república tiene costo extra";
    }
    else if(texto.includes("proveedor")){

        respuesta = "Con gusto pordemos ayudarte, por favor envianos un mensaje con todos los datos para hacerte la cotización sin costo a la siguiente dirección: moonsunventas@msn.com.mx ";
    }
    else if(texto.includes("precio")){

        respuesta = "Nuestras paletas cuestan desde $35 😄";
    }
    else if(texto.includes("costo")){

        respuesta = "Nuestras paletas cuestan desde $35 😄";
    }
    else if(texto.includes("horario")){

        respuesta = "Abrimos de 10 AM a 9 PM ⏰";
    }
    else if(texto.includes("ubicacion")){

        respuesta = "Estamos en Cuajimalpa, CDMX 📍";
    }
    else if(texto.includes("instagram")){

        respuesta = "Síguenos como @moonsun 🍭";
    }
    else if(texto.includes("favorita")){

        respuesta = "¡Todos amamos Chamoy explosivo!🍭";
    }
    else if(texto.includes("cuestan")){

        respuesta = "Nuestras paletas cuestan desde $35 😄";
    }
    else if(texto.includes("bye")){

        respuesta = "Nos vemos, sigue disfrutando con Moonsun";
    }
    else if(texto.includes("adios")){

        respuesta = "Nos vemos, sigue disfrutando con Moonsun";
    }
    else{

        respuesta = "Lo siento, aún estoy aprendiendo, ¿Puedes ser más claro?.";
    }

    // RESPUESTA BOT

    setTimeout(() => {

        chat.innerHTML += `
            <div class="mensaje bot">
                ${respuesta}
            </div>
        `;

        // BAJAR CHAT AUTOMÁTICAMENTE

        chat.scrollTop = chat.scrollHeight;

    }, 500);

    input.value = "";

    chat.scrollTop = chat.scrollHeight;
}

// ENVIAR CON ENTER

document.getElementById("mensaje").addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        enviarMensaje();
    }
});