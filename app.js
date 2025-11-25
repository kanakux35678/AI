document.addEventListener('DOMContentLoaded', () => {
    const imageUrl = "https://i.ytimg.com/vi/ofVfz4EaBHc/oar2.jpg?sqp=-oaymwEYCMAHEMAHSFqQAgHyq4qpAwcIARUAAIhC&rs=AOn4CLD_M6KP7QIDYpE6AtFqjJnmwScw4Q";

    new QRCode(document.getElementById('qrcode'), {
        text: imageUrl,
        width: 256,
        height: 256,
        colorDark: '#000000',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
});
