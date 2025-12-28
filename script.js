function hitungIteratif() {
    let arr = ambilInput();
    let max = arr[0];
    let min = arr[0];

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) max = arr[i];
        if (arr[i] < min) min = arr[i];
    }

    document.getElementById("output").innerHTML =
        `Iteratif → Max: ${max}, Min: ${min}, Selisih: ${max - min}`;
}

function hitungRekursif() {
    let arr = ambilInput();
    let hasil = cariMaxMin(arr, 0, arr[0], arr[0]);

    document.getElementById("output").innerHTML =
        `Rekursif → Max: ${hasil.max}, Min: ${hasil.min}, Selisih: ${hasil.max - hasil.min}`;
}

function cariMaxMin(arr, index, max, min) {
    if (index === arr.length) {
        return { max, min };
    }
    if (arr[index] > max) max = arr[index];
    if (arr[index] < min) min = arr[index];

    return cariMaxMin(arr, index + 1, max, min);
}

function ambilInput() {
    let input = document.getElementById("inputArray").value;
    return input.split(",").map(Number);
}
