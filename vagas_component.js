class VagasComponent extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
    }
  
    connectedCallback() {
      this.loadData();
    }
  
    async loadData() {
      try {
        const response = await fetch('vagas.json'); 
        const vagas = await response.json();
        this.render([vagas[0]]); 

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
      link.href = 'styles_vagas.css'; 
      this.shadowRoot.appendChild(link); 
  
      this.shadowRoot.innerHTML += `
        <div class="comp-vagas">
          <div class="vaga-titulo">🔥 Oportunidade em Destaque!</div>
          <p class="vaga-detalhe" style="margin-bottom: 10px;">
            <i class="fas fa-briefcase"></i> Módulo de Empregos e Estágios
          </p>
          ${vagas.map(v => {
            const tagClass = this.getTagClass(v.tipo);
            return `
              <a href="vagas.html" class="vaga-link">
                <div class="vaga-titulo">${v.titulo}</div>
                <p class="vaga-detalhe"><i class="fas fa-building"></i> ${v.empresa}</p>
                <p class="vaga-detalhe"><i class="fas fa-map-marker-alt"></i> ${v.local}</p>
                <div class="vaga-tags">
                    <span class="vaga-tag ${tagClass}">${v.tipo}</span>
                    <span class="vaga-tag" style="background-color: #777;">Expira em: ${v.data_limite}</span>
                </div>
              </a>
            `;
          }).join('')}
          <div style="text-align: right; margin-top: 15px;">
             <a href="vagas.html" style="color: #126ae2; text-decoration: none; font-size: 13px; font-weight: bold;">Ver todas as vagas <i class="fas fa-arrow-right"></i></a>
          </div>
        </div>
      `;
    }
}
  
customElements.define('vagas-component', VagasComponent);