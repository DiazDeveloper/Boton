document.addEventListener('DOMContentLoaded', () => {
    // 1. Referencias (Asegúrate de que coinciden con tu HTML)
    const panicButton = document.getElementById('activatePanic');
    const cancelButton = document.getElementById('cancelPanic');
    const goBackButton = document.getElementById('goBack');
    const panicStatus = document.getElementById('panicStatus');
    const panicHeaderText = document.getElementById('panicHeaderText');



    // 🚨 REFERENCIAS CRÍTICAS DE PANTALLAS 🚨
    // Asumiendo que el ID del contenedor principal es 'panic-main-screen'
    const panicMainScreen = document.getElementById('panic-main-screen'); // ESTA LÍNEA ES CRÍTICA
    const panicSentScreen = document.getElementById('panic-sent-screen'); 
    const panicDetailsScreen = document.getElementById('panic-details-screen'); // NUEVO: Detalle del pánico
    const privacyAvisoSscreen = document.getElementById('privacy-aviso-screen'); // NUEVO: Aviso de Privacidad
    const verMasPanicDetailsButton = document.getElementById('verMasPanicDetails'); 
    const deactivatePanicButton = document.getElementById('deactivatePanicButton'); // NUEVO: Botón Desactivar
    const goToPrivacyAvisoButton = document.getElementById('goToPrivacyAviso'); // NUEVO: Botón '1 Hora'
    const confirmShareButton = document.getElementById('confirmShare'); // NUEVO: Botón 'Sí'
    const denyShareButton = document.getElementById('denyShare'); // NUEVO: Botón 'No'

    const toggleInterAvisoButton = document.getElementById('toggleInterAviso'); 
    const interAvisoBox = document.getElementById('interAvisoBox');
    const retirarAlertaButton = document.getElementById('retirarAlertaButton');

    let isPanicActive = false;
    let confirmationTimeout;
    const COUNTDOWN_SECONDS = 5;

    // --- FUNCIÓN DE NAVEGACIÓN SIMPLE ---
    // Maneja la visibilidad entre la pantalla principal y la pantalla final.
    function navigatePanic(showScreen, hideScreen) {
        if (hideScreen) {
            hideScreen.classList.remove('active-screen');
            hideScreen.classList.add('hidden-screen');
        }
        if (showScreen) {
            showScreen.classList.remove('hidden-screen');
            showScreen.classList.add('active-screen');
        }
    }

    // --- FUNCIÓN DE LIMPIEZA DE ESTADO ---
    // Detiene el contador y restablece la UI al estado inicial 'PULSAR PARA ACTIVAR'.
    function resetPanicState() {
        if (confirmationTimeout) {
            clearTimeout(confirmationTimeout);
        }
        isPanicActive = false;
        
        // Resetear la UI
        panicButton.classList.remove('confirming');
        cancelButton.classList.add('hidden');
        panicHeaderText.textContent = "PULSAR PARA ACTIVAR:";
        panicStatus.textContent = 'Presiona el botón para enviar una alerta inmediata.';
        panicStatus.style.color = '#777';
        panicButton.disabled = false;
    }

    // --- FUNCIÓN QUE ENVÍA LA ALERTA FINAL ---
    // Se ejecuta por doble clic o al agotarse el contador.
    function resetPanicState() {
        if (confirmationTimeout) {
            clearTimeout(confirmationTimeout);
        }
        isPanicActive = false;
        
        // Resetear la UI
        panicButton.classList.remove('confirming');
        cancelButton.classList.add('hidden');
        panicHeaderText.textContent = "PULSAR PARA ACTIVAR:"; // Usa el nuevo p.timer-message
        panicStatus.textContent = 'Presiona el botón para enviar una alerta inmediata.';
        panicStatus.style.color = '#777';
        panicButton.disabled = false;
    }

    // --- FUNCIÓN QUE ENVÍA LA ALERTA FINAL ---
    function sendFinalAlert() {
        // Es posible que el navegador haya entrado aquí después del timeout
        if (isPanicActive) { 
            clearTimeout(confirmationTimeout);
            isPanicActive = false; 

            console.log("ALERTA DE PÁNICO ENVIADA DEFINITIVAMENTE.");

            // 🚨 SI LA NAVEGACIÓN FALLA, EL CÓDIGO MUERE AQUÍ.
            // Asegúrate de que panicMainScreen exista
            if (panicMainScreen && panicSentScreen) {
                navigatePanic(panicSentScreen, panicMainScreen);
            } else {
                console.error("ERROR: No se pudo encontrar una de las pantallas de pánico (panicMainScreen o panicSentScreen).");
            }
        }
    }

    // --- FUNCIÓN QUE INICIA EL PROCESO DE CONFIRMACIÓN ---
    function startConfirmation() {
        isPanicActive = true;
        
        // 1. Actualizar UI
        panicButton.classList.add('confirming');
        cancelButton.classList.remove('hidden');
        panicStatus.style.color = '#333';

        // 2. Iniciar cuenta regresiva
        let timeLeft = COUNTDOWN_SECONDS;
        // 🚨 CAMBIO CRÍTICO AQUÍ 🚨: Se actualiza el nuevo p.timer-message
        panicHeaderText.innerHTML = `En <span id="countdown">${timeLeft}</span> segundos se notificará a las autoridades y contactos de confianza...`;
        
        function countdown() {
            // ... (resto de la lógica del countdown) ...
            timeLeft--;
            const countdownSpan = document.getElementById('countdown');
            if (countdownSpan) countdownSpan.textContent = timeLeft;

            if (timeLeft <= 0) {
                sendFinalAlert();
            } else {
                confirmationTimeout = setTimeout(countdown, 1000);
            }
        }
        
        confirmationTimeout = setTimeout(countdown, 1000);
    }
    
    // --- MANEJADOR PRINCIPAL DEL BOTÓN DE PÁNICO (CLIC) ---
    if (panicButton) {
        panicButton.addEventListener('click', () => {
            if (panicButton.disabled) return;
            
            if (!isPanicActive) {
                // Primer clic: Inicia la Confirmación
                startConfirmation();
            } else {
                // Segundo clic: Envía la alerta inmediatamente
                sendFinalAlert();
            }
        });
    }

    // --- MANEJADOR DEL BOTÓN CANCELAR ---
    if (cancelButton) {
        cancelButton.addEventListener('click', () => {
            // Usa la función de reseteo.
            resetPanicState();
        });
    }

    // --- MANEJADOR DEL BOTÓN DE RETROCESO (FIX de CONGELAMIENTO) ---
    if (goBackButton) {
        goBackButton.addEventListener('click', () => {
            // 1. Si el contador está activo, detenlo y resetea la UI.
            if (isPanicActive) {
                 resetPanicState();
            }
            
            // 2. Navegación: Vuelve a la página anterior.
            window.history.back(); 
        });
    }

    // --- MANEJADOR DEL BOTÓN VER MÁS (Para futuras implementaciones) ---
    if (verMasPanicDetailsButton) {
        verMasPanicDetailsButton.addEventListener('click', () => {
            // Navega de la pantalla de confirmación a la pantalla de detalle
            navigatePanic(panicDetailsScreen, panicSentScreen); 
        });
    }

    if (deactivatePanicButton) {
        deactivatePanicButton.addEventListener('click', () => {
            
    
            console.log("Botón de pánico desactivado."); // Opcional: registrar en consola

            // 2. 🚀 Navegar a la pantalla principal del pánico (panic-main-screen)
            // Navegamos de la pantalla de detalles a la pantalla principal
            navigatePanic(panicMainScreen, panicDetailsScreen);
            
            // 3. ✨ IMPORTANTE: Restablecer el estado de la pantalla principal a "PULSAR PARA ACTIVAR"
            // Llamamos a resetPanicState para limpiar el contador/estado de "Enviado" en el fondo.
            resetPanicState(); 
        });
    }

    if (goToPrivacyAvisoButton) {
        goToPrivacyAvisoButton.addEventListener('click', () => {
            // Navega a la pantalla de aviso de privacidad desde los detalles
            navigatePanic(privacyAvisoSscreen, panicDetailsScreen);
        });
    }

    // --- MANEJADOR DEL BOTÓN "SÍ" (Continuar Compartiendo) ---
    if (confirmShareButton) {
        confirmShareButton.addEventListener('click', () => {
         
            // Volvemos a la pantalla de detalles. (El flujo continuaría en la aplicación real)
            navigatePanic(panicDetailsScreen, privacyAvisoSscreen);
        });
    }

    // --- MANEJADOR DEL BOTÓN "NO" (Detener y Desactivar) ---
    if (denyShareButton) {
        denyShareButton.addEventListener('click', () => {
            
            // 1. Navegamos a la pantalla principal de pánico (PULSAR PARA ACTIVAR).
            navigatePanic(panicMainScreen, privacyAvisoSscreen);
            // 2. Limpiamos el estado para que el botón esté inactivo.
            resetPanicState();
        });
    }

    if (toggleInterAvisoButton) {
        toggleInterAvisoButton.addEventListener('click', () => {
            // Simplemente añade o quita la clase 'hidden'
            if (interAvisoBox.classList.contains('hidden')) {
                interAvisoBox.classList.remove('hidden');
            } else {
                interAvisoBox.classList.add('hidden');
            }
        });
    }

    if (retirarAlertaButton) {
        retirarAlertaButton.addEventListener('click', () => {
            console.log("Botón de pánico desactivado.");

            // 2. Navegar a la pantalla principal del pánico (panic-main-screen)
            navigatePanic(panicMainScreen, panicDetailsScreen);
            
            // 3. Restablecer el estado de la pantalla principal
            resetPanicState(); 
        });
    }

});