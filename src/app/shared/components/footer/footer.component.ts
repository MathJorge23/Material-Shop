import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer__container">
        <p>MetalCorte — orçamento automático por medida. Preços calculados a partir do peso teórico.</p>
        <p class="footer__aviso">Os valores exibidos são estimativas e podem sofrer ajuste na confirmação do pedido.</p>
      </div>
    </footer>
  `,
  styles: [
    `
      .footer {
        border-top: 1px solid var(--cor-borda);
        margin-top: 48px;
        padding: 24px 0 40px;
      }
      .footer__container {
        max-width: 1180px;
        margin: 0 auto;
        padding: 0 24px;
        color: var(--cor-texto-fraco);
        font-size: 0.85rem;
      }
      .footer__aviso {
        margin-top: 4px;
        font-size: 0.78rem;
      }
    `
  ]
})
export class FooterComponent {}
