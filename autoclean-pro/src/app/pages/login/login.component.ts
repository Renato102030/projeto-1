import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  acceptedTerms: boolean = false;
  errorMessage: string = '';
  isRegisterMode: boolean = false;
  name: string = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, preencha todos os campos.';
      return;
    }

    if (!this.acceptedTerms) {
      this.errorMessage = 'Você deve aceitar os Termos de Uso e a Política de Privacidade.';
      return;
    }

    if (this.isRegisterMode) {
      this.register();
    } else {
      this.login();
    }
  }

  login(): void {
    const success = this.authService.login(this.email, this.password, this.acceptedTerms);

    if (success) {
      const user = this.authService.currentUserValue;
      if (user?.role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        // Usuários comuns não acessam o dashboard; levá-los para a home
        this.router.navigate(['/home']);
      }
    } else {
      this.errorMessage = 'Email ou senha inválidos.';
    }
  }

  register(): void {
    if (!this.name) {
      this.errorMessage = 'Por favor, informe seu nome.';
      return;
    }

    const success = this.authService.register(this.email, this.password, this.name);

    if (success) {
      this.errorMessage = '';
      alert('Cadastro realizado com sucesso! Faça login para continuar.');
      this.isRegisterMode = false;
      this.clearForm();
    } else {
      this.errorMessage = 'Este email já está cadastrado.';
    }
  }

  toggleMode(): void {
    this.isRegisterMode = !this.isRegisterMode;
    this.errorMessage = '';
    this.clearForm();
  }

  clearForm(): void {
    this.email = '';
    this.password = '';
    this.name = '';
    this.acceptedTerms = false;
  }
}
