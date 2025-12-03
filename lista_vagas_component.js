class ListaVagasComponent extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
  
    connectedCallback() {
      this.loadData();
      // Adiciona a lógica para fechar o modal
      this.shadowRoot.addEventListener('click', (event) => {
          const modal = this.shadowRoot.getElementById('filtro-modal');
          // Fecha ao clicar no botão 'x' ou no fundo
          if (event.target.classList.contains('close-btn') || event.target.id === 'filtro-modal') {
              modal.classList.remove('visible');
          }
      });
    }
  
    async loadData() {
      try {
        const response = await fetch('vagas.json'); 
        const vagas = await response.json();
        this.render(vagas); 
      } catch (error) {
        console.error('Erro ao carregar os dados das vagas:', error);
      }
    }

    getTagClass(tipo) {
        return tipo.toLowerCase().includes('estágio') ? 'tag-estagio' : 'tag-emprego';
    }
  
    render(vagas) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'styles_lista_vagas.css'; 
      this.shadowRoot.appendChild(link); 
  
      this.shadowRoot.innerHTML += `
        <div id="filtro-modal" class="filtro-modal">
            <div class="modal-content">
                <span class="close-btn">&times;</span>
                <h3>Filtrar Vagas</h3>
                
                <div class="filtro-grupo">
                    <h4>Tipo de Vaga</h4>
                    <label><input type="checkbox" name="tipo" value="Estágio"> Estágio</label>
                    <label><input type="checkbox" name="tipo" value="Emprego"> Emprego</label>
                </div>

                <div class="filtro-grupo">
                    <h4>Localidade</h4>
                    <select class="form-select">
                        <option value="">Todas as Localidades</option>
                        <option value="Remoto">Remoto</option>
                        <option value="Santa Rita do Sapucaí, MG">Santa Rita do Sapucaí, MG</option>
                        <option value="São Paulo, SP">São Paulo, SP</option>
                    </select>
                </div>

                <div class="filtro-grupo">
                    <h4>Empresa</h4>
                    <input type="text" class="form-input" placeholder="Nome da empresa">
                </div>
                
                <button class="btn-aplicar">Aplicar Filtros</button>
            </div>
        </div>
        <div class="vagas-lista-container">
          <div class="vagas-header">
            <p>Encontramos ${vagas.length} vagas para você.</p>
            <a href="candidaturas.html" class="btn-ver-candidaturas">
                Ver minhas Candidaturas <i class="fas fa-arrow-right"></i>
            </a>
          </div>
          ${vagas.map(v => {
            const tagClass = this.getTagClass(v.tipo);
            return `
              <div class="vaga-item">
                <div class="item-header">
                    <div class="vaga-titulo">${v.titulo}</div>
                    <div class="vaga-tag ${tagClass}">${v.tipo}</div>
                </div>
                <p class="vaga-empresa"><i class="fas fa-building"></i> ${v.empresa}</p>
                <p class="vaga-local"><i class="fas fa-map-marker-alt"></i> ${v.local}</p>
                <div class="item-footer">
                    <span>Expira: ${v.data_limite}</span>
                    <a href="#" class="btn-candidatar">Candidatar-se <i class="fas fa-arrow-right"></i></a>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
}
  
customElements.define('lista-vagas-component', ListaVagasComponent);