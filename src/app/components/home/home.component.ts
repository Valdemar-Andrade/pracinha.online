import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Router, RouterModule } from '@angular/router';
import { AuthLojistaService } from '../../services/auth-lojista.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ RouterModule, NgIf ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  safeShowcaseUrl: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer, private router: Router, private authLojista: AuthLojistaService) {
    this.safeShowcaseUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      `${window.location.origin}/vitrine/1`
    );
  }

  ngOnInit() {
    console.log('CSS carregado?',
      Array.from(document.styleSheets).some(s =>
        s.href?.includes('home.component.css')
    ));
  }

  logout() {
    this.authLojista.logout();
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    return !!this.authLojista.getAccessToken();
  }

  testLoginNavigation() {
    console.log('Clicou no link de login');
    console.log('Router config:', this.router.config);

    // Teste programático
    this.router.navigateByUrl('/login').then(success => {
      console.log('Navegação funcionou?', success);
    }).catch(err => {
      console.error('Erro na navegação:', err);
    });
  }
}
