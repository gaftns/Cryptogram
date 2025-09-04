document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const RIPEMD160Button = document.getElementById('RIPEMD160Button');
    const md5Button = document.getElementById('md5Button');
    const sha256Button = document.getElementById('sha256Button');
    const sha512Button = document.getElementById('sha512Button');
    const RIPEMD160Res = document.getElementById('RIPEMD160Res');
    const md5Res = document.getElementById('md5Res');
    const sha256Res = document.getElementById('sha256Res');
    const sha512Res = document.getElementById('sha512Res');

    RIPEMD160Button.addEventListener('click', () => {
        const file = fileInput.files[0];
        if (!file) {
            RIPEMD160Res.textContent = "Por favor selecciona un archivo primero.";
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const wordArray = CryptoJS.lib.WordArray.create(
                new Uint8Array(e.target.result)
            );
            const hash = CryptoJS.RIPEMD160(wordArray).toString(CryptoJS.enc.Hex);
            RIPEMD160Res.textContent = `RIPEMD160: ${hash}`;
        };
        reader.readAsArrayBuffer(file);
    });

    md5Button.addEventListener('click', () => {
        const file = fileInput.files[0];
        if (!file) {
            md5Res.textContent = "Por favor selecciona un archivo primero.";
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const wordArray = CryptoJS.lib.WordArray.create(
                new Uint8Array(e.target.result)
            );
            const hash = CryptoJS.MD5(wordArray).toString(CryptoJS.enc.Hex);
            md5Res.textContent = `MD5: ${hash}`;
        };
        reader.readAsArrayBuffer(file);
    });

    sha256Button.addEventListener('click', () => {
        const file = fileInput.files[0];
        if (!file) {
            sha256Res.textContent = "Por favor selecciona un archivo primero.";
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const wordArray = CryptoJS.lib.WordArray.create(
                new Uint8Array(e.target.result)
            );
            const hash = CryptoJS.SHA256(wordArray).toString(CryptoJS.enc.Hex);
            sha256Res.textContent = `SHA256: ${hash}`;
        };
        reader.readAsArrayBuffer(file);
    });

    sha512Button.addEventListener('click', () => {
        const file = fileInput.files[0];
        if (!file) {
            sha512Res.textContent = "Por favor selecciona un archivo primero.";
            return;
        }
        const reader = new FileReader();
        reader.onload = function(e) {
            const wordArray = CryptoJS.lib.WordArray.create(
                new Uint8Array(e.target.result)
            );
            const hash = CryptoJS.SHA512(wordArray).toString(CryptoJS.enc.Hex);
            sha512Res.textContent = `SHA512: ${hash}`;
        };
        reader.readAsArrayBuffer(file);
    });
});
