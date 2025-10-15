document.addEventListener('DOMContentLoaded', () => {
  const contenedor = document.getElementById('contenedor');

  fetch('https://pokeapi.co/api/v2/pokemon?limit=30')
    .then(res => res.json())
    .then(data => {
      data.results.forEach(pokemon => {
        fetch(pokemon.url)
          .then(res => res.json())
          .then(info => {
            const tipo = info.types[0].type.name;
            const card = document.createElement('div');
            card.classList.add('card', 'borde', tipo);

            card.innerHTML = `
              <img src="${info.sprites.other['official-artwork'].front_default}" alt="${info.name}">
              <h2>${info.name.charAt(0).toUpperCase() + info.name.slice(1)}</h2>
              <p>Peso: ${(info.weight / 10).toFixed(1)} kg</p>
              <p>Altura: ${(info.height / 10).toFixed(1)} m</p>
              <p class="Tipo">Tipo: ${info.types.map(t => t.type.name).join(' / ')}</p>
            `;

            contenedor.appendChild(card);
          });
      });
    })
    .catch(error => console.error('Error al cargar la API:', error));
});
