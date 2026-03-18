document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('main-container');
    const popSound = document.getElementById('popSound');

    const loveContent = [
        { type: 'image', value: 'Fatima.jpeg' },
        { type: 'image', value: 'Fatima-2.jpeg' },
        { type: 'image', value: 'Fatima-3.jpeg' },
        { type: 'image', value: 'Fatima-4.jpeg' },
        { type: 'image', value: 'Fatima-5.jpeg' },
        { type: 'image', value: 'Fatima-6.jpeg' },
        { type: 'text', value: "Preciosa" },
        { type: 'text', value: "Chaparrita" },
        { type: 'text', value: "Mi Vida" },
        { type: 'text', value: "Chihuahuita" },
        { type: 'text', value: "Te Amo" },
        { type: 'text', value: "Chula" }
    ];

    function createBubble() {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');

        const content = loveContent[Math.floor(Math.random() * loveContent.length)];

        bubble.dataset.type = content.type;
        bubble.dataset.value = content.value;

        const size = Math.random() * 80 + 30;
        const duration = Math.random() * 10 + 8;
        const horizontalPosition = Math.random() * 100;
        const sway = (Math.random() - 0.5) * 100;

        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${horizontalPosition}%`;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.setProperty('--sway', `${sway}px`);
        bubble.style.setProperty('font-size', `${size * 0.5}px`);

        bubble.addEventListener('click', (e) => {
            popSound.currentTime = 0;
            popSound.play();

            if (e.currentTarget.dataset.type === 'text') {
                createLoveText(e.clientX, e.clientY, e.currentTarget.dataset.value);
            } else if (e.currentTarget.dataset.type === 'image') {
                createLoveImage(e.clientX, e.clientY, e.currentTarget.dataset.value);
            }

            bubble.remove();
        }, { once: true });

        bubble.addEventListener('animationend', () => {
            bubble.remove();
        });

        container.appendChild(bubble);
    }

    function createLoveText(x, y, message) {
        const text = document.createElement('div');
        text.classList.add('love-text');
        text.textContent = message;
        text.style.left = `${x}px`;
        text.style.top = `${y}px`;
        container.appendChild(text);

        setTimeout(() => text.remove(), 2500);
    }

    function createLoveImage(x, y, imageUrl) {
        const img = document.createElement('img');
        img.classList.add('love-image');
        img.src = imageUrl;
        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
        container.appendChild(img);

        setTimeout(() => img.remove(), 2500);
    }

    setInterval(createBubble, 600);
});