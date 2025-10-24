import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgIf } from '@angular/common';
import { AuthLojistaService } from '../../services/auth-lojista.service';
import { UserRole } from '../../services/auth-security.service';
import { HttpStatusCode } from '@angular/common/http';

@Component({
  selector: 'app-login',
  imports: [ ReactiveFormsModule, NgIf, RouterModule ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage: string | null = null;
  isPendingApproval = false;
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthLojistaService
  ) {
    this.loginForm = this.fb.group({
      whatsapp: ['', [Validators.required, Validators.pattern(/^\d{9,11}$/)]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.errorMessage = null;
    this.isPendingApproval = false;

    const { whatsapp, password } = this.loginForm.value;

    this.authService.login(whatsapp, password).subscribe({
      next: (response: any) => {
        // { accessToken, refreshToken }
        localStorage.setItem('token_lojista', response.accessToken);
        localStorage.setItem('refresh_lojista', response.refreshToken);

        // Decodificar payload do accessToken
        const payload = JSON.parse(atob(response.accessToken.split('.')[1]));
        console.log('Decoded JWT (lojista):', payload.role);

        if (payload.role === UserRole.MERCHANT) {
          this.router.navigate(['/lojista/painel']);
        } else {
          this.router.navigate(['/']);
          console.error('Função de usuário desconhecida:', payload.role);
        }

        this.loading = false;
      },
      error: (err) => {
        if (err.status === HttpStatusCode.Forbidden) {
          this.isPendingApproval = true;
        } else {
          this.errorMessage = "WhatsApp ou senha inválidos";
        }
        this.loading = false;
      }
    });
  }

  formatWhatsApp(event: any) {
    let value = event.target.value.replace(/\D/g, '');
    if (value.length > 11) {
      value = value.substring(0, 11);
    }
    this.loginForm.get('whatsapp')?.setValue(value, { emitEvent: false });
  }
}
