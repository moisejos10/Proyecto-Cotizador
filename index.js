
const formulario = document.querySelector('#coin-form');
const monedaSelect = document.querySelector('#coin');
const criptoSelect = document.querySelector('#crypto');
const montoInput = document.querySelector('#amount');
const resultadoDiv = document.querySelector('#coin-info');


document.addEventListener('DOMContentLoaded', () => {
    formulario.addEventListener('submit', cotizarCriptomoneda);
});


function cotizarCriptomoneda(e) {
    e.preventDefault(); 


    const moneda = monedaSelect.value;
    const cripto = criptoSelect.value;
    const monto = montoInput.value;

   
    if (moneda === '' || cripto === '' || monto === '') {
        mostrarError('Todos los campos son obligatorios');
        return;
    }

    // Consultar API
    consultarAPI(moneda, cripto, monto);
}


async function consultarAPI(moneda, cripto, monto) {
   
    mostrarSpinner();

    const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cripto}&tsyms=${moneda}`;

    try {
        const respuesta = await fetch(url);
        const resultado = await respuesta.json();
        
        // Enviar los datos exactos a la función de mostrar
        mostrarCotizacionHTML(resultado.DISPLAY[cripto][moneda], resultado.RAW[cripto][moneda], monto, cripto);
    } catch (error) {
        console.log(error);
        mostrarError('Hubo un error al cotizar');
    }
}

//MOSTRAR RESULTADOS EN EL HTML
function mostrarCotizacionHTML(cotizacion, rawData, montoUsuario, codigoCripto) {
    // Limpiar HTML previo
    limpiarHTML();

    const { PRICE, HIGHDAY, LOWDAY, CHANGEPCT24HOUR } = cotizacion;
    const precioNumerico = rawData.PRICE; // Precio en número para calcular

    // Calcular cuánto puede comprar
    const cantidadPuedeComprar = (montoUsuario / precioNumerico).toFixed(4);

    
    resultadoDiv.innerHTML = `
        <p class="info">El precio es: <span class="price">${PRICE}</span></p>
        <p class="info">El precio más alto es: <span class="price">${HIGHDAY}</span></p>
        <p class="info">El precio más bajo es: <span class="price">${LOWDAY}</span></p>
        <p class="info">Variación 24H: <span class="price">${CHANGEPCT24HOUR}%</span></p>
        <p class="info" style="font-weight: 700; margin-top: 15px; font-size: 1.2rem;">
            Puede comprar: <span class="price">${cantidadPuedeComprar} ${codigoCripto}</span>
        </p>
    `;
}


function mostrarSpinner() {
    limpiarHTML();
   
    const spinner = document.createElement('p');
    spinner.textContent = 'Cargando cotización...';
    spinner.style.color = '#FFF';
    spinner.style.textAlign = 'center';
    resultadoDiv.appendChild(spinner);
}

function mostrarError(mensaje) {
    const error = document.createElement('p');
    error.textContent = mensaje;
    error.style.color = '#ff4d4d';
    error.style.textAlign = 'center';
    error.style.marginTop = '10px';

    // Evitar múltiples alertas
    const errorPrevio = document.querySelector('.error-msg');
    if(!errorPrevio) {
        error.classList.add('error-msg');
        formulario.appendChild(error);
        
        setTimeout(() => {
            error.remove();
        }, 3000);
    }
}

function limpiarHTML() {
    while(resultadoDiv.firstChild) {
        resultadoDiv.removeChild(resultadoDiv.firstChild);
    }
}