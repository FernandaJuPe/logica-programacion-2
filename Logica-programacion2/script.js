function convertirTemperatura() {
  let celsius;

  while (true) {
    let entrada = prompt("Ingrese la temperatura en grados Celsius:");
    celsius = Float(entrada);
    if (!isNaN(celsius)) {
      break;
    } else {
      alert("Ingresar un número válido.");
    }
  }

  let fahrenheit = (celsius * 9) / 5 + 32;
  let kelvin = celsius + 273.15;

  console.log(`Temperatura en Fahrenheit: ${fahrenheit.toFixed(2)} °F`);
  console.log(`Temperatura en Kelvin: ${kelvin.toFixed(2)} K`);
}

convertirTemperatura();
