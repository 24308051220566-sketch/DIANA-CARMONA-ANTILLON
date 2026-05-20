document.addEventListener("DOMContentLoaded", () => {
  const rectForm = document.getElementById("rectForm");
  if (rectForm) {
    rectForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const base = parseFloat(document.getElementById("base").value);
      const altura = parseFloat(document.getElementById("altura").value);
      const area = base * altura;
      document.getElementById("resultado").textContent = "El área es: " + area;
    });
  }

  const votarForm = document.getElementById("votarForm");
  if (votarForm) {
    votarForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const edad = parseInt(document.getElementById("edad").value);
      const mensaje = edad >= 18 
        ? "Sí, puede votar en las próximas elecciones." 
        : "No, aún no tiene la edad suficiente para votar.";
      document.getElementById("mensaje").textContent = mensaje;
    });
  }
});



const sueldoForm = document.getElementById("sueldoForm");
if (sueldoForm) {
  sueldoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const horas = parseFloat(document.getElementById("horas").value);
    const pagoHora = parseFloat(document.getElementById("pagoHora").value);
    let sueldo;

    if (horas <= 40) {
      sueldo = horas * pagoHora;
    } else {
      const horasNormales = 40 * pagoHora;
      const horasExtras = (horas - 40) * (pagoHora * 2);
      sueldo = horasNormales + horasExtras;
    }

    document.getElementById("sueldo").textContent =
      "El sueldo semanal es: $" + sueldo.toFixed(2);
  });
}




const regaloForm = document.getElementById("regaloForm");
if (regaloForm) {
  regaloForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const presupuesto = parseFloat(document.getElementById("presupuesto").value);
    let regalo;

    if (presupuesto <= 10) {
      regalo = "Tarjeta";
    } else if (presupuesto >= 11 && presupuesto <= 100) {
      regalo = "Chocolates";
    } else if (presupuesto >= 101 && presupuesto <= 250) {
      regalo = "Flores";
    } else if (presupuesto > 251) {
      regalo = "Anillo";
    } else {
      regalo = "No hay opción válida";
    }

    document.getElementById("opcionRegalo").textContent =
      "El regalo ideal es: " + regalo;
  });
}


const estacionamientoForm = document.getElementById("estacionamientoForm");
if (estacionamientoForm) {
  estacionamientoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const horas = parseInt(document.getElementById("horasEst").value);
    let costo = 0;

    if (horas <= 2) {
      costo = horas * 5;
    } else if (horas <= 5) {
      costo = (2 * 5) + ((horas - 2) * 4);
    } else if (horas <= 10) {
      costo = (2 * 5) + (3 * 4) + ((horas - 5) * 3);
    } else {
      costo = (2 * 5) + (3 * 4) + (5 * 3) + ((horas - 10) * 2);
    }

    document.getElementById("costoEst").textContent =
      "El costo total es: $" + costo.toFixed(2);
  });
}


const menorForm = document.getElementById("menorForm");
if (menorForm) {
  menorForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre1 = document.getElementById("nombre1").value;
    const edad1 = parseInt(document.getElementById("edad1").value);

    const nombre2 = document.getElementById("nombre2").value;
    const edad2 = parseInt(document.getElementById("edad2").value);

    const nombre3 = document.getElementById("nombre3").value;
    const edad3 = parseInt(document.getElementById("edad3").value);

    let menorNombre = nombre1;
    let menorEdad = edad1;

    if (edad2 < menorEdad) {
      menorNombre = nombre2;
      menorEdad = edad2;
    }
    if (edad3 < menorEdad) {
      menorNombre = nombre3;
      menorEdad = edad3;
    }

    document.getElementById("resultadoMenor").textContent =
      "La persona de menor edad es: " + menorNombre + " con " + menorEdad + " años.";
  });
}


o
const descuentoForm = document.getElementById("descuentoForm");
if (descuentoForm) {
  descuentoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const precio = parseFloat(document.getElementById("precio").value);
    let descuento = 0;

    if (precio >= 200) {
      descuento = precio * 0.15;
    } else if (precio > 100 && precio < 200) {
      descuento = precio * 0.12;
    } else if (precio < 100) {
      descuento = precio * 0.10;
    }

    const total = precio - descuento;

    document.getElementById("resultadoDescuento").textContent =
      "Precio original: $" + precio.toFixed(2) +
      " | Descuento: $" + descuento.toFixed(2) +
      " | Total a pagar: $" + total.toFixed(2);
  });
}



const becaForm = document.getElementById("becaForm");
if (becaForm) {
  becaForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const edad = parseInt(document.getElementById("edad").value);
    const promedio = parseFloat(document.getElementById("promedio").value);
    let resultado;

    if (edad > 18) {
      if (promedio >= 9) {
        resultado = "Beca de $2000.00";
      } else if (promedio >= 7.5) {
        resultado = "Beca de $1000.00";
      } else if (promedio >= 6.0) {
        resultado = "Beca de $500.00";
      } else {
        resultado = "Carta de invitación a estudiar más.";
      }
    } else {
      if (promedio >= 9) {
        resultado = "Beca de $3000.00";
      } else if (promedio >= 8) {
        resultado = "Beca de $2000.00";
      } else if (promedio >= 6) {
        resultado = "Beca de $100.00";
      } else {
        resultado = "Carta de invitación a estudiar más.";
      }
    }

    document.getElementById("resultadoBeca").textContent =
      "Resultado: " + resultado;
  });
}



const bonoForm = document.getElementById("bonoForm");
if (bonoForm) {
  bonoForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const antiguedad = parseInt(document.getElementById("antiguedad").value);
    const sueldo = parseFloat(document.getElementById("sueldo").value);

    let bonoAntiguedad = 0;
    let bonoSueldo = 0;

    // Bono por antigüedad
    if (antiguedad > 2 && antiguedad < 5) {
      bonoAntiguedad = sueldo * 0.20;
    } else if (antiguedad >= 5) {
      bonoAntiguedad = sueldo * 0.30;
    }

    
    if (sueldo < 1000) {
      bonoSueldo = sueldo * 0.25;
    } else if (sueldo > 1000 && sueldo <= 3500) {
      bonoSueldo = sueldo * 0.15;
    } else if (sueldo > 3500) {
      bonoSueldo = sueldo * 0.10;
    }

    
    const bonoFinal = Math.max(bonoAntiguedad, bonoSueldo);

    document.getElementById("resultadoBono").textContent =
      "Bono por antigüedad: $" + bonoAntiguedad.toFixed(2) +
      " | Bono por sueldo: $" + bonoSueldo.toFixed(2) +
      " | Bono asignado (mayor): $" + bonoFinal.toFixed(2);
  });
}


const polizaForm = document.getElementById("polizaForm");
if (polizaForm) {
  polizaForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const tipo = document.getElementById("tipo").value;
    const edad = parseInt(document.getElementById("edad").value);
    const alcohol = document.getElementById("alcohol").checked;
    const lentes = document.getElementById("lentes").checked;
    const enfermedad = document.getElementById("enfermedad").checked;

    let costoBase = (tipo === "A") ? 1200 : 950;
    let cargos = 0;

    if (alcohol) cargos += costoBase * 0.10;
    if (lentes) cargos += costoBase * 0.05;
    if (enfermedad) cargos += costoBase * 0.05;
    if (edad > 40) {
      cargos += costoBase * 0.20;
    } else {
      cargos += costoBase * 0.10;
    }

    const costoFinal = costoBase + cargos;

    document.getElementById("resultadoPoliza").textContent =
      "Costo base: $" + costoBase.toFixed(2) +
      " | Cargos adicionales: $" + cargos.toFixed(2) +
      " | Costo total: $" + costoFinal.toFixed(2);
  });
}


const vacacionesForm = document.getElementById("vacacionesForm");
if (vacacionesForm) {
  vacacionesForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const costoKm = parseFloat(document.getElementById("costoKm").value);

   
    const destinos = [
      { nombre: "México", km: 750 },
      { nombre: "Puerto Vallarta", km: 800 },
      { nombre: "Acapulco", km: 1200 },
      { nombre: "Cancún", km: 1800 }
    ];

    // Calcular costo ida y vuelta
    let resultados = destinos.map(dest => {
      return {
        nombre: dest.nombre,
        costo: (dest.km * 2) * costoKm
      };
    });

    // Encontrar el destino más barato
    let destinoElegido = resultados[0];
    for (let i = 1; i < resultados.length; i++) {
      if (resultados[i].costo < destinoElegido.costo) {
        destinoElegido = resultados[i];
      }
    }

    // Mostrar resultados
    let texto = "Costos de viaje ida y vuelta:\n";
    resultados.forEach(r => {
      texto += r.nombre + ": $" + r.costo.toFixed(2) + "\n";
    });

    texto += "El destino más económico es: " + destinoElegido.nombre;
    document.getElementById("resultadoVacaciones").textContent = texto;
  });
}


const bonoAntiguedadForm = document.getElementById("bonoAntiguedadForm");
if (bonoAntiguedadForm) {
  bonoAntiguedadForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const anios = parseInt(document.getElementById("anios").value);
    let bono = 0;

    if (anios >= 1 && anios <= 5) {
      bono = anios * 100;
    } else if (anios > 5) {
      bono = 1000;
    } else {
      bono = 0;
    }

    document.getElementById("resultadoAntiguedad").textContent =
      "El bono correspondiente es: $" + bono.toFixed(2);
  });
}


const sueldoEspecialForm = document.getElementById("sueldoEspecialForm");
if (sueldoEspecialForm) {
  sueldoEspecialForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const horas = parseInt(document.getElementById("horasTrab").value);
    const pagoHora = parseFloat(document.getElementById("pagoHora").value);
    let sueldo = 0;

    if (horas <= 40) {
      sueldo = horas * pagoHora;
    } else if (horas <= 45) {
      sueldo = (40 * pagoHora) + ((horas - 40) * pagoHora * 2);
    } else if (horas <= 50) {
      sueldo = (40 * pagoHora) + (5 * pagoHora * 2) + ((horas - 45) * pagoHora * 3);
    } else {
      document.getElementById("resultadoSueldoEspecial").textContent =
        "No está permitido trabajar más de 50 horas.";
      return;
    }

    document.getElementById("resultadoSueldoEspecial").textContent =
      "El sueldo semanal es: $" + sueldo.toFixed(2);
  });
}




const viajeForm = document.getElementById("viajeForm");
if (viajeForm) {
  viajeForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const alumnos = parseInt(document.getElementById("alumnos").value);
    let costoPorAlumno = 0;

    if (alumnos > 100) {
      costoPorAlumno = 20;
    } else if (alumnos >= 50 && alumnos <= 100) {
      costoPorAlumno = 35;
    } else if (alumnos >= 20 && alumnos <= 49) {
      costoPorAlumno = 40;
    } else if (alumnos < 20) {
      costoPorAlumno = 70;
    }

    const costoTotal = alumnos * costoPorAlumno;

    document.getElementById("resultadoViaje").textContent =
      "Costo por alumno: $" + costoPorAlumno.toFixed(2) +
      " | Costo total del viaje: $" + costoTotal.toFixed(2);
  });
}
