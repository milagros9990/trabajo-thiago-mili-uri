// Efecto de resalte al hacer clic en el menú
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
        const targetId = this.getAttribute('href').substring(1);
        const section = document.getElementById(targetId);
        if (section) {
            section.classList.remove('highlight');
            void section.offsetWidth;
            section.classList.add('highlight');
            setTimeout(() => {
                section.classList.remove('highlight');
            }, 1000);
        }
    });
});

// --- Actividad: Ordenar Notas ---
const listaNotas = document.getElementById('nota-lista');
const verificarBtn = document.getElementById('verificar-btn');
const reiniciarBtn = document.getElementById('reiniciar-btn');
const resultado = document.getElementById('resultado');

const ordenCorrecto = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
const notaIcono = '🎵';

let draggedItem = null;

// Función para barajar un arreglo
function barajar(array) {
    const copia = [...array];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

// Función para renderizar las notas en el DOM
function renderizarNotas(notas) {
    listaNotas.innerHTML = '';
    notas.forEach(nota => {
        const li = document.createElement('li');
        li.textContent = `${nota} ${notaIcono}`;
        li.setAttribute('draggable', true);
        listaNotas.appendChild(li);

        // Eventos drag and drop
        li.addEventListener('dragstart', () => {
            draggedItem = li;
            li.classList.add('dragging');
        });

        li.addEventListener('dragend', () => {
            draggedItem = null;
            li.classList.remove('dragging');
        });

        li.addEventListener('dragover', (e) => {
            e.preventDefault();
            const target = li;
            const bounding = target.getBoundingClientRect();
            const offset = e.clientY - bounding.top;

            if (offset > bounding.height / 2) {
                target.after(draggedItem);
            } else {
                target.before(draggedItem);
            }
        });
    });
}

// Función para reiniciar la actividad
function reiniciarActividad() {
    const barajadas = barajar(ordenCorrecto);
    renderizarNotas(barajadas);
    resultado.textContent = '';
}

// Verificar orden del usuario
verificarBtn.addEventListener('click', () => {
    const items = Array.from(listaNotas.children);
    const notasUsuario = items.map(li => li.textContent.replace(notaIcono, '').trim());

    let todoCorrecto = true;

    items.forEach((li, index) => {
        li.classList.remove('incorrecto');
        if (notasUsuario[index] !== ordenCorrecto[index]) {
            li.classList.add('incorrecto');
            todoCorrecto = false;
        }
    });

    if (todoCorrecto) {
        resultado.textContent = '✅ ¡Correcto! Has ordenado las notas musicales.';
        resultado.style.color = 'green';
    } else {
        resultado.textContent = '❌ El orden no es correcto. Las notas incorrectas están marcadas en rojo.';
        resultado.style.color = 'red';
    }
});

// Botón de reiniciar
reiniciarBtn.addEventListener('click', reiniciarActividad);

// Inicializar al cargar
reiniciarActividad();
