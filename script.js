const canvi = {
    EUR: 1,
    USD: 1.08,
    GBP: 0.86,
    JPY: 162.50,
} // hemos creado un objeto para el canvio de monedas

// estamos haciendo referencias al elemento del html (DOM), identificándolos x su Id (id del html!)
// así "conectamos" y podemos interactuar con los elementos del html
const inputQuantitat = document.getElementById('quantitat'); 
const selectOrigen = document.getElementById('moneda-origen');
const selectDesti = document.getElementById('moneda-desti');
const botoConvertir = document.getElementById('boto-convertir');
const inputResultat = document.getElementById('resultat-conversio');

function calcularConversio() {
    // creamos una variable en donde guardamos el valor que lee js en formato float (decimal)
    const quantitat = parseFloat(inputQuantitat.value);
    
    if (isNaN(quantitat)|| quantitat<0) {
        alert('Error');
    } else {
        //primero, se convierte cualquier valor a euro
        const canviAEuro = quantitat/canvi[selectOrigen.value];
        
        //luego, una vez convertido a euro, convertimos en la divisa seleccionada a canviar.
        const conversio = canviAEuro*canvi[selectDesti.value];

        //con el resultado en const conversio, lo guardamos en la cajita de resultado 
        inputResultat.value = `${conversio.toFixed(2)} ${selectDesti.value}`;
    }   
}

//cogemos la variable const con la que queremos interactuar
//llamamos al método .add... que escucha lo que hace el usuario
// y al hacer click, es el tipo de acciones que esperamos, xra luego llamar a calcularConversio()
botoConvertir.addEventListener('click',calcularConversio);

// puede ser click, keypress (al apretar una tecla) o mouseenter (al pasar el ratón)
