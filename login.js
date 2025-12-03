
// Función para reiniciar el formulario y la vista
function resetForm() {
    const loginForm = document.getElementById('loginForm');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('errorMessage');
    const recoveryMessage = document.getElementById('recovery-message'); 

    // Oculta todos los mensajes y contenedores de estado
    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';
    recoveryMessage.style.display = 'none'; 

    // Muestra el formulario principal
    loginForm.style.display = 'block'; 
    
    // Limpia los campos
    loginForm.reset(); 
    
    errorMessage.textContent = '';
}

// -----------------------------------------------------
// NUEVA FUNCIÓN: Validación de Contraseña con Regex
// -----------------------------------------------------
function validatePassword(password) {
    let errors = [];
    
    // 1. Mínimo 8 caracteres
    if (password.length < 8) {
        errors.push("Debe tener al menos 8 caracteres.");
    }
    // 2. Al menos una mayúscula
    if (!/[A-Z]/.test(password)) {
        errors.push("Debe contener al menos una letra mayúscula.");
    }
    // 3. Al menos una minúscula
    if (!/[a-z]/.test(password)) {
        errors.push("Debe contener al menos una letra minúscula.");
    }
    // 4. Al menos un número
    if (!/[0-9]/.test(password)) {
        errors.push("Debe contener al menos un número (0-9).");
    }

    return errors; // Devuelve un array con los errores encontrados
}
// -----------------------------------------------------


document.addEventListener('DOMContentLoaded', (event) => {
    const loginForm = document.getElementById('loginForm');
    const successMessage = document.getElementById('success-message');
    const errorMessage = document.getElementById('errorMessage');
    const forgotPassLink = document.getElementById('forgotPassLink');
    const recoveryMessage = document.getElementById('recovery-message'); 

    if (!loginForm || !forgotPassLink) {
        console.error('Error: No se pudieron encontrar los elementos necesarios en el DOM.');
        return;
    }

    // Estado inicial
    loginForm.style.display = 'block'; 
    successMessage.style.display = 'none';
    recoveryMessage.style.display = 'none';


    // 1. Lógica para envío del formulario (login)
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault(); 
        errorMessage.style.display = 'none';
        errorMessage.textContent = ''; 

        const nombreCompleto = document.getElementById('nombreCompleto').value;
        const email = document.getElementById('usuario').value;
        const password = document.getElementById('password').value;
        
        let validationErrors = [];

        // VALIDACIÓN DE CAMPOS VACÍOS
        if (nombreCompleto.trim() === '' || email.trim() === '' || password.trim() === '') {
            validationErrors.push('Todos los campos son obligatorios.');
        }

        // VALIDACIÓN DE CONTRASEÑA (SÓLO SI NO HAY ERRORES DE CAMPOS VACÍOS)
        if (validationErrors.length === 0) {
            const passwordErrors = validatePassword(password);
            validationErrors.push(...passwordErrors);
        }

        // ------------------------------------
        // MOSTRAR ERRORES AL USUARIO
        // ------------------------------------
        if (validationErrors.length > 0) {
            errorMessage.innerHTML = `**Error de Validación:**<br><ul><li>${validationErrors.join('</li><li>')}</li></ul>`;
            errorMessage.style.display = 'block';
            return; 
        }

        // --- SIMULACIÓN DE ÉXITO ---
        console.log('Datos listos para ser enviados al backend:', { nombreCompleto, email, password });
        
        // Transición: Oculta el formulario, muestra el mensaje de éxito
        loginForm.style.display = 'none';
        successMessage.style.display = 'flex';
    });

    // 2. Lógica para el enlace "Olvidé mi contraseña"
    forgotPassLink.addEventListener('click', function(e) {
        e.preventDefault(); 
        loginForm.style.display = 'none';
        errorMessage.style.display = 'none';
        recoveryMessage.style.display = 'block';
    });
});