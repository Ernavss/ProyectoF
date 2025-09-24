let password = ''; // 
const correctPassword = '2112'; // Cambia esto a tu contraseña secreta (ej: fecha 14/02)

function addDigit(digit) {
    password += digit;
    document.getElementById('password').value = '*'.repeat(password.length);
}

function clearInput() {
    password = '';
    document.getElementById('password').value = '';
}

function checkPassword() {
    if (password === correctPassword) {
        alert('¡Código correcto! Disfruta de las flores. 🌸🌼🌺');
         window.location.href = 'flowers.html'; // Redirige a la página de flores
        document.getElementById('calculator').classList.add('hidden');
        document.getElementById('animation').classList.remove('hidden');
        startFlowerAnimation();
    } else {
        alert('¡Código incorrecto! Intenta de nuevo. 😊');
        clearInput();
    }
}