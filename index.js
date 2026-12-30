function masuk() {

    let nama = document.getElementById("username").value;

    if (nama.trim() === "") {
        alert("Masukkan nama!");
        return;
    }

    document.getElementById("sapaan").innerText =
        "Halo, " + nama + "!";

    document.getElementById("login").classList.remove("active");
    document.getElementById("home").classList.add("active");

    perbarui();
}

function perbarui() {

    let sekarang = new Date();

    document.getElementById("jam").innerText =
        sekarang.toLocaleTimeString("id-ID");

    document.getElementById("tanggal").innerText =
        sekarang.toLocaleDateString("id-ID");

}

function keluar() {

    document.getElementById("home").classList.remove("active");
    document.getElementById("login").classList.add("active");

}

setInterval(perbarui, 1000);
