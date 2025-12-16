// ================= NAVIGASI HALAMAN =================
function showPage(page) {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("gauss-jordan").style.display = "none";
    document.getElementById("jacobi").style.display = "none";

    if (page === "gj") {
        document.getElementById("gauss-jordan").style.display = "block";
    } else if (page === "jacobi") {
        document.getElementById("jacobi").style.display = "block";
    } else {
        document.getElementById("dashboard").style.display = "block";
    }
}

// tampilkan dashboard pertama kali
showPage("dashboard");


// tampilkan default
showMenu("gj");

// ================= GAUSS JORDAN =================
function hitungGaussJordan() {
    let a11 = parseFloat(document.getElementById("gj_a11").value);
    let a12 = parseFloat(document.getElementById("gj_a12").value);
    let b1  = parseFloat(document.getElementById("gj_b1").value);
    let a21 = parseFloat(document.getElementById("gj_a21").value);
    let a22 = parseFloat(document.getElementById("gj_a22").value);
    let b2  = parseFloat(document.getElementById("gj_b2").value);

    let langkah = "";

    let det = a11 * a22 - a12 * a21;
    if (det === 0) {
        document.getElementById("gj_hasil").innerText =
            "Sistem tidak memiliki solusi unik";
        return;
    }

    let x = (b1 * a22 - a12 * b2) / det;
    let y = (a11 * b2 - b1 * a21) / det;

    langkah += "Det = " + det + "\n";
    langkah += "x = " + x + "\n";
    langkah += "y = " + y + "\n";

    document.getElementById("gj_langkah").innerText = langkah;
    document.getElementById("gj_hasil").innerText =
        "x = " + x.toFixed(4) + ", y = " + y.toFixed(4);
}

// ================= JACOBI =================
function hitungJacobi() {
    let a11 = parseFloat(document.getElementById("a11").value);
    let a12 = parseFloat(document.getElementById("a12").value);
    let a13 = parseFloat(document.getElementById("a13").value);

    let a21 = parseFloat(document.getElementById("a21").value);
    let a22 = parseFloat(document.getElementById("a22").value);
    let a23 = parseFloat(document.getElementById("a23").value);

    let a31 = parseFloat(document.getElementById("a31").value);
    let a32 = parseFloat(document.getElementById("a32").value);
    let a33 = parseFloat(document.getElementById("a33").value);

    let b1 = parseFloat(document.getElementById("b1").value);
    let b2 = parseFloat(document.getElementById("b2").value);
    let b3 = parseFloat(document.getElementById("b3").value);

    let iter = parseInt(document.getElementById("iterasi").value);

    let x = 0, y = 0, z = 0;
    let hasil = "";

    for (let i = 1; i <= iter; i++) {
        let xBaru = (b1 - a12*y - a13*z) / a11;
        let yBaru = (b2 - a21*x - a23*z) / a22;
        let zBaru = (b3 - a31*x - a32*y) / a33;

        hasil += `Iterasi ${i}:\n`;
        hasil += `x = ${xBaru.toFixed(4)}, `;
        hasil += `y = ${yBaru.toFixed(4)}, `;
        hasil += `z = ${zBaru.toFixed(4)}\n\n`;

        x = xBaru;
        y = yBaru;
        z = zBaru;
    }

    document.getElementById("output").innerText = hasil;
}
