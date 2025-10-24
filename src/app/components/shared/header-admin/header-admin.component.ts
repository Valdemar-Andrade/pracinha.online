import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthSecurityService } from '../../../services/auth-security.service';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-header-admin',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header-admin.component.html',
  styleUrls: ['./header-admin.component.css']
})
export class HeaderAdminComponent {
  constructor(private auth: AuthSecurityService, private router: Router) {}

  logout() {
    this.auth.logout();
    this.router.navigateByUrl('/security-management/login');
  }

  navigateToAdmin() {
    this.router.navigateByUrl('admin/aprovar-lojistas');
  }
}
