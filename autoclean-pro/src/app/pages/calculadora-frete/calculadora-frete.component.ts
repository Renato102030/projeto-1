import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora-frete',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './calculadora-frete.component.html',
  styleUrls: ['./calculadora-frete.component.scss']
})
export class CalculadoraFreteComponent {
  cep: string = '';
  resultado: string = '';

  calcularFrete() {
    if (!this.cep || this.cep.length < 8) {
      this.resultado = 'Informe um CEP válido.';
      return;
    }
    // Simulação simples de cálculo
    this.resultado = `Frete para ${this.cep}: R$ 19,90 (estimado)`;
  }
}
