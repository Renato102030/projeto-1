import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  getCategoryLabel(category: string): string {
    const labels: { [key: string]: string } = {
      'lavagem': 'Lavagem',
      'acabamento': 'Acabamento',
      'interior': 'Interior',
      'acessorios': 'Acessórios'
    };
    return labels[category] || category;
  }
}
