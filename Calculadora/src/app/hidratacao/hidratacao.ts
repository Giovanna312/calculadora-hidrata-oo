import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hidratacao',
  imports: [FormsModule, CommonModule],
  templateUrl: './hidratacao.html',
  styleUrl: './hidratacao.css',
})
export class Hidratacao {
  peso: number = 0;
  nivelDeAtividade = [
    { id: 1, descricao: 'Sedentário' },
    { id: 2, descricao: 'Moderadamente Ativo' },
    { id: 3, descricao: 'Intensamente Ativo' }
  ]
  opcaoSelecionada: number | null = null;
  agua: number = 35;
  aguaResultado: number = 0;
  garrafa: number = 0;
  calcular() {
    switch (this.opcaoSelecionada) {
      case 1:
        this.aguaResultado=(this.peso/this.agua)*1.0;
        break;
      case 2:
        this.aguaResultado=(this.peso/this.agua)*1.2;
        break;
      case 3:
        this.aguaResultado=(this.peso/this.agua)*1.5;
        break;
    }
    this.garrafa=Math.ceil(this.aguaResultado/0.5);
  }
}
