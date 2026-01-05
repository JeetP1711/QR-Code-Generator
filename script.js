const qrImage = document.getElementById("qrImage");
const downloadBtn = document.querySelector(".download");

function generateQR() {
    const text = document.getElementById("qrText").value;

    if (text.trim() === "") {
        alert("Please enter text or URL");
        return;
    }

    const qrURL =
        "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=" +
        encodeURIComponent(text);

    qrImage.src = qrURL;
    qrImage.style.display = "block";
    downloadBtn.style.display = "block";
}

function downloadQR() {
    const link = document.createElement("a");
    link.href = qrImage.src;
    link.download = "qr-code.png";
    link.click();
}
