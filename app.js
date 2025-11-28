document.addEventListener('DOMContentLoaded', () => {
    const displayUrl = "display.html";

    new QRCode(document.getElementById('qrcode'), {
        text: displayUrl,
        width: 256,
        height: 256,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
});
