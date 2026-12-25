document.addEventListener('click', (event) => {

        for (let i = 0; i < 7; i++) {
            const flame = document.createElement('span');

            flame.className = 'fire-effect';

            flame.style.left = `${event.clientX}px`;
            flame.style.top = `${event.clientY}px`;

            flame.style.setProperty('--x', `${(Math.random() - 0.5) * 50}px`);
            flame.style.setProperty('--delay', `${Math.random() * 150}ms`);

            document.body.appendChild(flame);

            flame.addEventListener('animationend', () => flame.remove());
        }
});