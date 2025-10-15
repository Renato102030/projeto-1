import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'carrinho',
    loadComponent: () => import('./pages/carrinho/carrinho.component').then(m => m.CarrinhoComponent)
  },
  {
    path: 'termos',
    loadComponent: () => import('./pages/termos/termos.component').then(m => m.TermosComponent)
  },
  {
    path: 'calculadora-frete',
    loadComponent: () => import('./pages/calculadora-frete/calculadora-frete.component').then(m => m.CalculadoraFreteComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
    // Tornar dashboard acessível apenas para administradores
    canActivate: [adminGuard]
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.component').then(m => m.AdminComponent),
    canActivate: [adminGuard],
    children: [
      {
        path: '',
        redirectTo: 'produtos',
        pathMatch: 'full'
      },
      {
        path: 'produtos',
        loadComponent: () => import('./pages/admin/produtos/produtos.component').then(m => m.AdminProdutosComponent)
      },
      {
        path: 'pedidos',
        loadComponent: () => import('./pages/admin/pedidos/pedidos.component').then(m => m.AdminPedidosComponent)
      },
      {
        path: 'usuarios',
        loadComponent: () => import('./pages/admin/usuarios/usuarios.component').then(m => m.AdminUsuariosComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
