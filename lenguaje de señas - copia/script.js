// Navigation functionality
document.querySelectorAll('[data-page]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetPage = this.getAttribute('data-page');
        
        // Update active nav link
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        this.classList.add('active');
        
        // Show target section
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(targetPage).classList.add('active');
    });
});

// Game functionality - MODIFICADO PARA USAR IMÁGENES
const signs = [
    { image: 'a.jpg', meaning: 'A' },
    { image: 'b.jpg', meaning: 'B' },
    { image: 'c.jpg', meaning: 'C' },
    { image: 'd.jpg', meaning: 'D' },
    { image: 'e.jpg', meaning: 'E' },
    { image: 'f.jpg', meaning: 'F' },
    { image: 'g.jpg', meaning: 'G' },
    { image: 'h.jpg', meaning: 'H' },
    { image: 'i.jpg', meaning: 'I' },
    { image: 'j.jpg', meaning: 'J' },
    { image: 'k.jpg', meaning: 'K' },
    { image: 'l.jpg', meaning: 'L' },
    { image: 'm.jpg', meaning: 'M' },
    { image: 'n.jpg', meaning: 'N' },  
    { image: 'o.jpg', meaning: 'O' },
    { image: 'p.jpg', meaning: 'P' },
    { image: 'q.jpg', meaning: 'Q' },
    { image: 'r.jpg', meaning: 'R' },
    { image: 's.jpg', meaning: 'S' },
    { image: 't.jpg', meaning: 'T' },
    { image: 'u.jpg', meaning: 'U' },
    { image: 'v.jpg', meaning: 'V' },
    { image: 'w.jpg', meaning: 'W' },
    { image: 'x.jpg', meaning: 'X' },
    { image: 'y.jpg', meaning: 'Y' },
    { image: 'z.jpg', meaning: 'Z' }
];

let currentSignIndex = 0;
let practiceCount = 0;
let meaningVisible = false;

function nextSign() {
    currentSignIndex = Math.floor(Math.random() * signs.length);
    const currentSign = signs[currentSignIndex];
    
    // Limpiar el contenedor de imagen
    const signDisplay = document.getElementById('sign-display');
    signDisplay.innerHTML = '';
    
    // Crear y configurar la imagen
    const signImage = document.createElement('img');
    signImage.id = 'sign-image';
    signImage.src = `imagenes/${currentSign.image}`;
    signImage.alt = currentSign.meaning;
    
    // Manejar error si la imagen no se carga
    signImage.onerror = function() {
        // Si la imagen no existe, mostrar un placeholder
        this.style.display = 'none';
        const placeholder = document.createElement('div');
        placeholder.textContent = '📷';
        placeholder.style.fontSize = '5rem';
        placeholder.title = 'Imagen no encontrada: ' + currentSign.image;
        signDisplay.appendChild(placeholder);
    };
    
    signDisplay.appendChild(signImage);
    document.getElementById('sign-meaning').textContent = '¿Qué significa?';
    document.getElementById('sign-meaning').style.opacity = '0.5';
    
    practiceCount++;
    document.getElementById('count').textContent = practiceCount;
    meaningVisible = false;
}

function showMeaning() {
    const currentSign = signs[currentSignIndex];
    document.getElementById('sign-meaning').textContent = currentSign.meaning;
    document.getElementById('sign-meaning').style.opacity = '1';
    meaningVisible = true;
}

// Initialize game
document.addEventListener('DOMContentLoaded', function() {
    // Asignar event listeners a los botones
    document.getElementById('next-sign-btn').addEventListener('click', nextSign);
    document.getElementById('show-meaning-btn').addEventListener('click', showMeaning);
    
    // Inicializar el juego
    nextSign();
});

// Add some interactive effects
document.addEventListener('mousemove', function(e) {
    const cursor = document.createElement('div');
    cursor.style.position = 'fixed';
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursor.style.width = '4px';
    cursor.style.height = '4px';
    cursor.style.background = 'rgba(255, 255, 255, 0.5)';
    cursor.style.borderRadius = '50%';
    cursor.style.pointerEvents = 'none';
    cursor.style.zIndex = '9999';
    document.body.appendChild(cursor);
    
    setTimeout(() => {
        cursor.remove();
    }, 500);
});

// Smooth scrolling for better UX
document.documentElement.style.scrollBehavior = 'smooth';