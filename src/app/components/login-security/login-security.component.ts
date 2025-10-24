import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthSecurityService, LoginPayload } from '../../services/auth-security.service';

@Component({
  selector: 'app-login-security',
  imports: [CommonModule, FormsModule],
  templateUrl: './login-security.component.html',
  styleUrl: './login-security.component.css'
})
export class LoginSecurityComponent {
  username = '';
  password = '';
  showPassword = false;

  loading = false;
  errorMessage = '';

  constructor(private auth: AuthSecurityService, private router: Router) {}

  async onSubmit() {
    this.errorMessage = '';
    if (!this.username.trim() || !this.password.trim()) {
      this.errorMessage = 'Informe usuário e senha.';
      return;
    }

    this.loading = true;
    const payload: LoginPayload = {
      username: this.username.trim(),
      password: this.password.trim(),
    };

    this.auth.login(payload).subscribe({
      next: (res) => {
        this.loading = false;
        // Redireciona para a primeira página do módulo
        this.router.navigateByUrl('/security-management/funcionalidade-list');
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage =
          err?.error?.message || 'Falha ao autenticar. Verifique as credenciais.';
        console.error(err);
      },
    });
  }
}
