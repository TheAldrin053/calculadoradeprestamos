function sumar() {
    let monto = parseFloat(document.getElementById("monto").value.replace(/,/g, ""));
    let tasaAnual = parseFloat(document.getElementById("tasa").value);
    let meses = parseInt(document.getElementById("meses").value);
    let tasaMensual = (tasaAnual / 100) / 12;
    let cuota = monto * tasaMensual / (1 - Math.pow(1 + tasaMensual, -meses));
    let totalPagado = cuota * meses;
    let interesTotal = totalPagado - monto;

    document.getElementById("cuota").innerHTML =" Cuota mensual estimada: RD$ " +
        cuota.toLocaleString("es-DO", { minimumFractionDigits: 2 });

    document.getElementById("interes").innerHTML = " Total de interés pagado: RD$ " +
    interesTotal.toLocaleString("es-DO", { minimumFractionDigits: 2 });
}

function formatearNumero(input) {
    // Quitar todo lo que no sea número o punto
    let valor = input.value.replace(/[^0-9.]/g, "");

    if (valor === "") {
        input.value = "";
        return;
    }

    // Separar decimales
    let partes = valor.split(".");
    partes[0] = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    input.value = partes.join(".");
}

