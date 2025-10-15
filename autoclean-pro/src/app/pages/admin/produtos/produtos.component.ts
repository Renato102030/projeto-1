import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../services/product.service';
import { Product, PRODUCT_CATEGORIES } from '../../../models/product.model';

@Component({
  selector: 'app-admin-produtos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produtos.component.html',
  styleUrls: ['./produtos.component.scss']
})
export class AdminProdutosComponent implements OnInit {
  products: Product[] = [];
  categories = PRODUCT_CATEGORIES;
  isEditing: boolean = false;
  showForm: boolean = false;

  editingProduct: Product = this.getEmptyProduct();

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.products.subscribe(products => {
      this.products = products;
    });
  }

  getEmptyProduct(): Product {
    return {
      id: '',
      name: '',
      description: '',
      price: 0,
      image: '',
      category: 'lavagem',
      inStock: true,
      createdAt: new Date()
    };
  }

  openAddForm(): void {
    this.isEditing = false;
    this.editingProduct = this.getEmptyProduct();
    this.showForm = true;
  }

  openEditForm(product: Product): void {
    this.isEditing = true;
    this.editingProduct = { ...product };
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingProduct = this.getEmptyProduct();
  }

  saveProduct(): void {
    if (!this.editingProduct.name || !this.editingProduct.description || this.editingProduct.price <= 0) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    if (this.isEditing) {
      this.productService.updateProduct(this.editingProduct);
      alert('Produto atualizado com sucesso!');
    } else {
      this.editingProduct.id = Date.now().toString();
      this.editingProduct.createdAt = new Date();
      this.productService.addProduct(this.editingProduct);
      alert('Produto adicionado com sucesso!');
    }

    this.closeForm();
  }

  deleteProduct(id: string): void {
    if (confirm('Deseja realmente excluir este produto?')) {
      this.productService.deleteProduct(id);
      alert('Produto excluído com sucesso!');
    }
  }

  getCategoryLabel(category: string): string {
    const cat = this.categories.find(c => c.value === category);
    return cat ? cat.label : category;
  }
}
