/**
 * TOOLKIT DE PRESCRIPCIÓN — TODOBARRO
 * Script para validación de formulario y acordeón FAQ
 * Demo interna / No publicar
 */

// ==========================================
// ACORDEÓN FAQ
// ==========================================

function initAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const isExpanded = header.getAttribute('aria-expanded') === 'true';
            const content = header.nextElementSibling;

            // Toggle estado
            header.setAttribute('aria-expanded', !isExpanded);
            content.hidden = isExpanded;
        });
    });
}

// ==========================================
// MOSTRAR/OCULTAR FECHA ESTIMADA
// ==========================================

function initProyectoEnCurso() {
    const radioButtons = document.querySelectorAll('input[name="proyecto-en-curso"]');
    const fechaGroup = document.getElementById('fecha-estimada-group');

    radioButtons.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'si') {
                fechaGroup.style.display = 'block';
            } else {
                fechaGroup.style.display = 'none';
                document.getElementById('fecha-estimada').value = '';
            }
        });
    });
}

// ==========================================
// VALIDACIÓN DEL FORMULARIO
// ==========================================

function validateField(field) {
    const errorSpan = field.parentElement.querySelector('.error-message');
    let isValid = true;
    let errorMessage = '';

    // Limpiar error previo
    if (errorSpan) {
        errorSpan.textContent = '';
    }
    field.classList.remove('error');

    // Campos requeridos
    if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        errorMessage = 'Este campo es obligatorio';
    }

    // Email
    if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
            isValid = false;
            errorMessage = 'Email no válido';
        }
    }

    // Radio buttons (proyecto-en-curso)
    if (field.type === 'radio' && field.hasAttribute('required')) {
        const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
        const isChecked = Array.from(radioGroup).some(radio => radio.checked);
        if (!isChecked) {
            isValid = false;
            errorMessage = 'Selecciona una opción';
        }
    }

    // Checkbox consentimiento
    if (field.type === 'checkbox' && field.id === 'consentimiento') {
        if (!field.checked) {
            isValid = false;
            errorMessage = 'Debes aceptar la política de privacidad';
        }
    }

    // Mostrar error
    if (!isValid && errorSpan) {
        errorSpan.textContent = errorMessage;
        field.classList.add('error');
    }

    return isValid;
}

function initFormValidation() {
    const form = document.getElementById('toolkit-form');
    const formSuccess = document.getElementById('form-success');

    if (!form) return;

    // Validación en tiempo real
    const fields = form.querySelectorAll('input[required], select[required]');
    fields.forEach(field => {
        // Blur validation
        field.addEventListener('blur', () => {
            validateField(field);
        });

        // Input validation (para limpiar errores al escribir)
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) {
                validateField(field);
            }
        });

        // Para radio buttons, validar al cambiar
        if (field.type === 'radio') {
            field.addEventListener('change', () => {
                // Validar todos los radio del mismo grupo
                const radioGroup = document.querySelectorAll(`input[name="${field.name}"]`);
                radioGroup.forEach(radio => validateField(radio));
            });
        }
    });

    // Submit
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Validar todos los campos requeridos
        let isFormValid = true;
        const requiredFields = form.querySelectorAll('input[required], select[required]');

        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        // Validación especial para radio buttons
        const proyectoRadios = form.querySelectorAll('input[name="proyecto-en-curso"]');
        const proyectoChecked = Array.from(proyectoRadios).some(radio => radio.checked);
        if (!proyectoChecked) {
            isFormValid = false;
            const errorSpan = proyectoRadios[0].closest('fieldset').querySelector('.error-message');
            if (errorSpan) {
                errorSpan.textContent = 'Selecciona una opción';
            }
        }

        // Validación consentimiento
        const consentimiento = form.querySelector('#consentimiento');
        if (!validateField(consentimiento)) {
            isFormValid = false;
        }

        if (!isFormValid) {
            // Scroll al primer campo con error
            const firstError = form.querySelector('.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                firstError.focus();
            }
            return;
        }

        // Recoger datos del formulario
        const formData = new FormData(form);
        const data = {
            nombre: formData.get('nombre'),
            apellidos: formData.get('apellidos'),
            email: formData.get('email'),
            empresa: formData.get('empresa'),
            rol: formData.get('rol'),
            provincia: formData.get('provincia') || 'No especificada',
            proyectoEnCurso: formData.get('proyecto-en-curso'),
            fechaEstimada: formData.get('fecha-estimada') || null,
            intereses: formData.getAll('interes'),
            consentimiento: formData.get('consentimiento') === 'on',
            timestamp: new Date().toISOString()
        };

        // TODO: En producción, aquí iría la llamada a API/backend
        console.log('Datos del formulario (DEMO):', data);

        // Simular descarga
        alert(`✅ Demo: descarga simulada\n\nEn producción entregaríamos:\n[familia]_toolkit.zip\n\nDatos capturados:\n- ${data.nombre} ${data.apellidos}\n- ${data.email}\n- ${data.empresa} (${data.rol})\n- Intereses: ${data.intereses.join(', ') || 'Ninguno'}`);

        // Mostrar mensaje de éxito
        form.style.display = 'none';
        formSuccess.style.display = 'block';
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Guardar en localStorage (solo para demo)
        try {
            localStorage.setItem('toolkit_demo_submission', JSON.stringify(data));
        } catch (e) {
            console.warn('No se pudo guardar en localStorage:', e);
        }
    });
}

// ==========================================
// SMOOTH SCROLL PARA ANCLAS
// ==========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // Skip empty anchors

            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('🧱 Toolkit de Prescripción — Todobarro (DEMO)');
    console.log('⚠️  Landing de demostración interna. No publicar.');

    initAccordion();
    initProyectoEnCurso();
    initFormValidation();
    initSmoothScroll();

    // Cargar datos previos si existen (para testing)
    try {
        const savedData = localStorage.getItem('toolkit_demo_submission');
        if (savedData) {
            console.log('📦 Datos previos encontrados en localStorage:', JSON.parse(savedData));
        }
    } catch (e) {
        // Silenciar error si localStorage no está disponible
    }
});

// ==========================================
// UTILIDAD: LOG DE EJEMPLO PARA TESTING
// ==========================================

// Descomentar para testing:
// window.testForm = function() {
//     const form = document.getElementById('toolkit-form');
//     const testData = {
//         nombre: 'María',
//         apellidos: 'García López',
//         email: 'maria.garcia@estudiodearquitectura.com',
//         empresa: 'Estudio de Arquitectura García',
//         rol: 'arquitecto',
//         provincia: 'Madrid',
//         'proyecto-en-curso': 'si',
//         'fecha-estimada': '2025-11-01',
//         consentimiento: true
//     };

//     Object.keys(testData).forEach(key => {
//         const field = form.querySelector(`[name="${key}"]`);
//         if (field) {
//             if (field.type === 'checkbox' || field.type === 'radio') {
//                 field.checked = testData[key];
//             } else {
//                 field.value = testData[key];
//             }
//         }
//     });

//     console.log('✅ Formulario rellenado con datos de prueba. Ahora haz submit.');
// };
