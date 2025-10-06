const stars = document.querySelectorAll('.star');
const resultado = document.getElementById('resultado');
let selectedValue = 0;

// Función para cargar promedio desde el servidor
async function cargarPromedio() {
  const res = await fetch('/rating');
  const data = await res.json();
  resultado.textContent = `⭐ Promedio: ${data.promedio} (${data.total} votos)`;
}

// Hover y selección de estrellas
stars.forEach((star, idx) => {
  star.addEventListener('mouseover', () => {
    stars.forEach((s, i) => s.classList.toggle('hover', i <= idx));
  });

  star.addEventListener('mouseout', () => {
    stars.forEach(s => s.classList.remove('hover'));
    stars.forEach((s, i) => s.classList.toggle('selected', i < selectedValue));
  });

  star.addEventListener('click', async () => {
    selectedValue = idx + 1;
    stars.forEach((s, i) => s.classList.toggle('selected', i < selectedValue));

    // Guardar en servidor
    await fetch('/rating', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ value: selectedValue })
    });

    await cargarPromedio();
  });
});

cargarPromedio();
