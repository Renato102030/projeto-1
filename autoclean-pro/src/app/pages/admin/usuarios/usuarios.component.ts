import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-admin-usuarios',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class AdminUsuariosComponent implements OnInit {
  users: User[] = [];
  currentUserId: string = '';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.currentUserId = this.authService.currentUserValue?.id || '';
    this.loadUsers();
  }

  loadUsers(): void {
    this.users = this.authService.getUsers()
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  toggleAdminRole(user: User): void {
    if (user.id === this.currentUserId) {
      alert('Você não pode alterar seu próprio papel de administrador.');
      return;
    }

    const newRole: 'user' | 'admin' = user.role === 'admin' ? 'user' : 'admin';
    const updatedUser: User = { ...user, role: newRole };
    
    this.authService.updateUser(updatedUser);
    this.loadUsers();
    
    alert(`Usuário ${user.email} agora é ${newRole === 'admin' ? 'administrador' : 'usuário comum'}.`);
  }

  deleteUser(user: User): void {
    if (user.id === this.currentUserId) {
      alert('Você não pode excluir sua própria conta.');
      return;
    }

    if (confirm(`Deseja realmente excluir o usuário ${user.email}?`)) {
      this.authService.deleteUser(user.id);
      this.loadUsers();
      alert('Usuário excluído com sucesso!');
    }
  }

  getRoleLabel(role: string): string {
    return role === 'admin' ? 'Administrador' : 'Usuário';
  }

  getRoleClass(role: string): string {
    return role === 'admin' ? 'role-admin' : 'role-user';
  }
}
