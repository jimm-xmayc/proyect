document.addEventListener('DOMContentLoaded', () => {
    const card = document.getElementById('card');
    const front = document.getElementById('front');
    const back = document.getElementById('back');

    card.addEventListener('click', () => {
        // Ocultamos el frente y mostramos la carta
        front.style.display = 'none';
        back.style.display = 'block';
    });
});