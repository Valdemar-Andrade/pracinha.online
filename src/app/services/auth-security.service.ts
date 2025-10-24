import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';

export enum UserRole {
  ADMIN = 'ADMIN',
  ROOT = 'ROOT',
  MERCHANT = "ROLE_MERCHANT"
}

export interface LoginPayload {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string; // apenas o JWT
}

@Injectable({
  providedIn: 'root'
})
export class AuthSecurityService {
  private apiUrl = 'http://localhost:8080/service-security/auth';

  constructor(private http: HttpClient) {}

  login(payload: LoginPayload): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, payload).pipe(
      tap((res: any) => {
        localStorage.setItem('auth_access', res.accessToken);
        localStorage.setItem('auth_refresh', res.refreshToken);

        const decoded: any = jwtDecode(res.accessToken);
        console.log('Decoded JWT (admin/root):', decoded);
      })
    );
  }

  logout() {
    localStorage.removeItem('auth_access');
    localStorage.removeItem('auth_refresh');
    window.location.href = '/security-management/login';
  }

  getAccessToken(): string | null {
    return localStorage.getItem('auth_access');
  }

  getRefreshToken(): string | null {
    return localStorage.getItem('auth_refresh');
  }

  getUser(): { username: string; role: string } | null {
    const token = this.getAccessToken();
    if (!token) return null;
    try {
      const decoded: any = jwtDecode(token);
      return { username: decoded.sub, role: decoded.role };
    } catch {
      return null;
    }
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      const decoded: any = jwtDecode(token);
      if (decoded?.exp) {
        const now = Math.floor(Date.now() / 1000);
        return decoded.exp > now;
      }
      return true;
    } catch {
      return false;
    }
  }

  hasRole(role: UserRole): boolean {
    return this.getUser()?.role === role;
  }
}
