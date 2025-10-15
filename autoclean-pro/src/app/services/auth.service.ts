import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject: BehaviorSubject<User | null>;
  public currentUser: Observable<User | null>;
  private lastRouteKey = 'lastRoute';

  constructor() {
    const storedUser = localStorage.getItem('currentUser');
    this.currentUserSubject = new BehaviorSubject<User | null>(
      storedUser ? JSON.parse(storedUser) : null
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public get isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  public get isAdmin(): boolean {
    return this.currentUserValue?.role === 'admin';
  }

  login(email: string, password: string, acceptedTerms: boolean): boolean {
    if (!acceptedTerms) {
      return false;
    }

    // Simulação de autenticação - em produção, fazer chamada à API
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      this.currentUserSubject.next(user);
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
  }

  register(email: string, password: string, name: string): boolean {
    const users = this.getUsers();
    
    if (users.find(u => u.email === email)) {
      return false; // Email já existe
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      name,
      role: 'user',
      createdAt: new Date()
    };

    users.push(newUser);
    this.saveUsers(users);
    return true;
  }

  getUsers(): User[] {
    const users = localStorage.getItem('users');
    if (!users) {
      // Criar usuário admin padrão
      const defaultUsers: User[] = [
        {
          id: '1',
          email: 'admin@autoclean.com',
          password: 'admin123',
          name: 'Administrador',
          role: 'admin',
          createdAt: new Date()
        },
        {
          id: '2',
          email: 'user@autoclean.com',
          password: 'user123',
          name: 'Usuário Teste',
          role: 'user',
          createdAt: new Date()
        }
      ];
      this.saveUsers(defaultUsers);
      return defaultUsers;
    }
    return JSON.parse(users);
  }

  saveUsers(users: User[]): void {
    localStorage.setItem('users', JSON.stringify(users));
  }

  updateUser(user: User): void {
    const users = this.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      this.saveUsers(users);
    }
  }

  deleteUser(userId: string): void {
    const users = this.getUsers();
    const filteredUsers = users.filter(u => u.id !== userId);
    this.saveUsers(filteredUsers);
  }

  saveLastRoute(route: string): void {
    if (this.isLoggedIn) {
      localStorage.setItem(this.lastRouteKey, route);
    }
  }

  getLastRoute(): string | null {
    return localStorage.getItem(this.lastRouteKey);
  }

  clearLastRoute(): void {
    localStorage.removeItem(this.lastRouteKey);
  }
}
