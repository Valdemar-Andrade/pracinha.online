import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthSecurityService } from '../../../services/auth-security.service';

@Component({
  selector: 'app-header',
  imports: [ CommonModule, RouterModule ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  exportAs: 'HeaderComponent'
})
export class HeaderComponent {

  constructor(private router: Router, private authSecurity: AuthSecurityService) {}

  logout() {
    this.authSecurity.logout();
  }
}
