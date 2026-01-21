function ambilInput() {
    let input = document.getElementById("inputData").value;
    return input.split(",").map(Number);
}

// ================= ITERATIF =================
function hitungIteratif() {
    let arr = ambilInput();
    let start = performance.now();

    let max = arr[0];
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }

    let end = performance.now();

    document.getElementById("output").innerHTML =
        `Iteratif → Max: ${max}, Min: ${min}, Selisih: ${max - min}<br>
         Waktu Eksekusi: ${(end - start).toFixed(4)} ms`;
}

// ================= REKURSIF =================
function cariMaxMin(arr, index, max, min) {
    if (index === arr.length) {
        return { max, min };
    }
    if (arr[index] > max) max = arr[index];
    if (arr[index] < min) min = arr[index];

    return cariMaxMin(arr, index + 1, max, min);
}

function hitungRekursif() {
    let arr = ambilInput();
    let start = performance.now();

    let hasil = cariMaxMin(arr, 0, arr[0], arr[0]);

    let end = performance.now();

    document.getElementById("output").innerHTML =
        `Rekursif → Max: ${hasil.max}, Min: ${hasil.min}, Selisih: ${hasil.max - hasil.min}<br>
         Waktu Eksekusi: ${(end - start).toFixed(4)} ms`;
}
