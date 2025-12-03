class ListaCandidaturasComponent extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
  
    connectedCallback() {
      this.loadData();
    }
  
    async loadData() {
      try {
        const response = await fetch('candidaturas.json'); 
        const candidaturas = await response.json();
        this.render(candidaturas); 
      } catch (error) {
        console.error('Erro ao carregar dados de candidaturas:', error);
      }
    }

    getStatusClass(status) {
        if (status.includes('Entrevista')) return 'status-entrevista';
        if (status.includes('Em Análise')) return 'status-analise';
        if (status.includes('Recusado')) return 'status-recusado';
        return 'status-pendente';
    }
  
    render(candidaturas) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'styles_candidaturas.css'; 
      this.shadowRoot.appendChild(link); 
  
      this.shadowRoot.innerHTML += `
        <div class="candidaturas-container">
          <div class="candidaturas-header">
            <p>Você tem ${candidaturas.length} candidaturas registradas.</p>
          </div>
          ${candidaturas.map(c => {
            const statusClass = this.getStatusClass(c.status);
            return `
              <div class="candidatura-item">
                <div class="item-details">
                    <div class="vaga-titulo">${c.vaga}</div>
                    <p class="empresa-nome"><i class="fas fa-building"></i> ${c.empresa}</p>
                    <p class="data-candidatura"><i class="fas fa-calendar-check"></i> Candidatado em: ${c.data_candidatura}</p>
                </div>
                <div class="status-tag ${statusClass}">${c.status}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }
}
  
customElements.define('lista-candidaturas-component', ListaCandidaturasComponent);