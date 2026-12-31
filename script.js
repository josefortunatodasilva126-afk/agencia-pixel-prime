fetch('aulas.json')
  .then(res => res.json())
  .then(aulas => {
    const lista = document.getElementById('lista-aulas');
    lista.innerHTML = aulas.map(a => `
      <div class="card">
        <h3>${a.nivel}</h3>
        <p>${a.descricao}</p>
        <p><strong>${a.preco.toLocaleString()} Kz</strong> • ${a.horario} • ${a.local}</p>
        <a class="btn-small" href="https://wa.me/244951654911?text=Olá%20Mr.%20Joseph,%20quero%20a%20${encodeURIComponent(a.nivel)}">Marcar Esta</a>
      </div>
    `).join('');
  });