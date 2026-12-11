
function filterAgenda(kategori, tombol) {
    var tombolFilter = document.querySelectorAll(".filter");
    var kartuAgenda = document.querySelectorAll(".agenda");
    var jumlah = 0;

    for (var i = 0; i < tombolFilter.length; i++) {
        tombolFilter[i].classList.remove("active");
    }

    tombol.classList.add("active");

    for (var i = 0; i < kartuAgenda.length; i++) {
        if (kategori == "semua" || kartuAgenda[i].dataset.kategori == kategori) {
            kartuAgenda[i].style.display = "block";
            jumlah++;
        } else {
            kartuAgenda[i].style.display = "none";
        }
    }

    if (jumlah == 0) {
        document.getElementById("pesanKosong").hidden = false;
    } else {
        document.getElementById("pesanKosong").hidden = true;
    }
}

function bukaFoto(gambar) {
    document.getElementById("fotoBesar").src = gambar.src;
    document.getElementById("besar").style.display = "flex";
}

function tutupFoto() {
    document.getElementById("besar").style.display = "none";
}
