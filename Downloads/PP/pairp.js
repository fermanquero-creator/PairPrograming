function esPar(numero) {
    return numero % 2 === 0;
}
function parOImpar(numero) {
    return esPar(numero) ? "par" : "impar"
}
function calificacionConLetra(calificacion) {
    if (calificacion <= 0 || calificacion > 100) {
        return "calificacion incorrecta";
    } else if (calificacion >= 90) {
        return "A"
    } else if (calificacion >= 80) {
        return "B"
    } else if (calificacion >= 70) {
        return "C"
    } else if (calificacion >= 60) {
        return "D"
    }else{
        return "F"
    }
}
function main(){
    console.log(`7 es ${parOImpar(7)}`);
    console.log(`10 es ${parOImpar(10)}`);
    console.log(`Calificacion 85: ${calificacionConLetra(85)}`);
    console.log(`Calificacion 59: ${calificacionConLetra(59)}`);
}
main()