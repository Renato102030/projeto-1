import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { CartItem } from '../../models/cart.model';

@Component({
  selector: 'app-carrinho',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.scss']
})
export class CarrinhoComponent implements OnInit {
  cartItems: CartItem[] = [];
  total: number = 0;
  cep: string = '';
  freteValue: number | null = null;

  constructor(
    public cartService: CartService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });
  }

  updateQuantity(productId: string, quantity: number): void {
    if (quantity < 1) {
      this.removeItem(productId);
      return;
    }
    this.cartService.updateQuantity(productId, quantity);
  }

  removeItem(productId: string): void {
    if (confirm('Deseja remover este item do carrinho?')) {
      this.cartService.removeFromCart(productId);
    }
  }

  clearCart(): void {
    if (confirm('Deseja limpar todo o carrinho?')) {
      this.cartService.clearCart();
    }
  }

  calcularFrete(): void {
    const numericCep = this.cep.replace(/\D/g, '');
    if (!numericCep || numericCep.length < 8) {
      alert('Informe um CEP válido.');
      return;
    }

    // Regra simples de simulação: valores baseados no último dígito do CEP
    const lastDigit = parseInt(numericCep.charAt(numericCep.length - 1), 10);
    const base = 12.9; // valor base
    const variable = (lastDigit % 5) * 3.5; // variação
    this.freteValue = base + variable;
  }

  finalizePurchase(): void {
    if (!this.authService.isLoggedIn) {
      alert('Você precisa fazer login para finalizar a compra.');
      this.router.navigate(['/login']);
      return;
    }

    if (this.cartItems.length === 0) {
      alert('Seu carrinho está vazio.');
      return;
    }

    // Aqui pode criar o pedido, mas redireciona para pagamento
    this.router.navigate(['/pagamento']);
  }
}
