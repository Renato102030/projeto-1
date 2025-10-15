import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../../services/cart.service';
import { Order, ORDER_STATUS, OrderStatus } from '../../../models/cart.model';

@Component({
  selector: 'app-admin-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedidos.component.html',
  styleUrls: ['./pedidos.component.scss']
})
export class AdminPedidosComponent implements OnInit {
  orders: Order[] = [];
  filteredOrders: Order[] = [];
  orderStatus = ORDER_STATUS;
  selectedStatus: string = 'all';
  selectedOrder: Order | null = null;
  showDetails: boolean = false;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orders = this.cartService.getOrders()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    this.filterOrders();
  }

  filterOrders(): void {
    if (this.selectedStatus === 'all') {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(o => o.status === this.selectedStatus);
    }
  }

  onStatusFilterChange(status: string): void {
    this.selectedStatus = status;
    this.filterOrders();
  }

  updateOrderStatus(orderId: string, newStatus: OrderStatus): void {
    this.cartService.updateOrderStatus(orderId, newStatus);
    this.loadOrders();
    alert('Status do pedido atualizado com sucesso!');
  }

  viewOrderDetails(order: Order): void {
    this.selectedOrder = order;
    this.showDetails = true;
  }

  closeDetails(): void {
    this.showDetails = false;
    this.selectedOrder = null;
  }

  getStatusLabel(status: string): string {
    const statusObj = this.orderStatus.find(s => s.value === status);
    return statusObj ? statusObj.label : status;
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'em_separacao': 'status-pending',
      'enviado': 'status-shipped',
      'entregue': 'status-delivered',
      'cancelado': 'status-cancelled'
    };
    return classes[status] || '';
  }
}
