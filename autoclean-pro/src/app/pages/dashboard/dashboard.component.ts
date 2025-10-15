import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { Order, ORDER_STATUS } from '../../models/cart.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  userOrders: Order[] = [];
  orderStatus = ORDER_STATUS;
  vendasUltimos7Dias: { date: string; total: number }[] = [];
  tooltipVisible = false;
  tooltipX = 0;
  tooltipY = 0;
  tooltipText = '';

  constructor(
    private authService: AuthService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.currentUser = this.authService.currentUserValue;
    this.loadUserOrders();
    this.loadVendasUltimos7Dias();
  }

  loadUserOrders(): void {
    if (this.currentUser) {
      const allOrders = this.cartService.getOrders();
      this.userOrders = allOrders
        .filter(order => order.userId === this.currentUser!.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
  }

  populateDemoSales(): void {
    const demo: Order[] = [];
    const user = this.authService.currentUserValue;
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const total = Math.round((Math.random() * 300 + 50) * 100) / 100; // entre 50 e 350
      demo.push({
        id: Date.now().toString() + i,
        userId: user ? user.id : 'demo-user',
        userEmail: user ? user.email : 'demo@demo.com',
        items: [],
        total,
        status: 'entregue',
        createdAt: d,
        updatedAt: d
      });
    }
    this.cartService.seedDemoOrders(demo, true);
    this.loadVendasUltimos7Dias();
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

  getTotalSpent(): number {
    return this.userOrders
      .filter(order => order.status !== 'cancelado')
      .reduce((total, order) => total + order.total, 0);
  }

  private loadVendasUltimos7Dias(): void {
    const orders = this.cartService.getOrders()
      .filter(o => o.status !== 'cancelado')
      .map(o => ({ ...o, createdAt: new Date(o.createdAt) }));

    const days: { [key: string]: number } = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
      days[key] = 0;
    }

    orders.forEach(o => {
      const key = o.createdAt.toISOString().slice(0, 10);
      if (key in days) {
        days[key] += o.total;
      }
    });

    this.vendasUltimos7Dias = Object.keys(days).map(k => ({ date: k, total: days[k] }));
  }

  getMaxVenda(): number {
    if (!this.vendasUltimos7Dias || this.vendasUltimos7Dias.length === 0) return 1;
    return Math.max(...this.vendasUltimos7Dias.map(v => v.total, 1)) || 1;
  }

  formatCurrency(value: number): string {
    return value.toFixed(2);
  }

  showTooltip(event: MouseEvent, item: { date: string; total: number }): void {
    // compute coordinates relative to the SVG coordinate system for accurate placement
    const targetEl = (event.target as Element);
    const svg = targetEl.closest('svg') as SVGSVGElement | null;
    if (!svg) {
      this.tooltipVisible = false;
      return;
    }

    const pt = svg.createSVGPoint();
    pt.x = (event as MouseEvent).clientX;
    pt.y = (event as MouseEvent).clientY;
    const svgP = pt.matrixTransform(svg.getScreenCTM()!.inverse());

    const tooltipWidth = 120;
    const tooltipHeight = 40;
    // center tooltip horizontally on the mouse x and place above the bar
    let x = svgP.x - tooltipWidth / 2;
    let y = svgP.y - tooltipHeight - 8;

    // clamp inside viewBox (viewBox width 700, height 220)
    const viewW = 700;
    const viewH = 220;
    const margin = 8;
    if (x < margin) x = margin;
    if (x + tooltipWidth > viewW - margin) x = viewW - margin - tooltipWidth;
    if (y < margin) y = svgP.y + 8; // if not enough space above, place below the point

    this.tooltipX = x;
    this.tooltipY = y;
    this.tooltipText = `${item.date}: R$ ${this.formatCurrency(item.total)}`;
    this.tooltipVisible = true;
  }

  hideTooltip(): void {
    this.tooltipVisible = false;
  }
}
