import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthLojistaService {

  private apiUrl = 'http://localhost:8080/service-security/auth';

  constructor(private http: HttpClient) { }

  login(whatsapp: string, password: string) {
    return this.http.post(`${this.apiUrl}/login`, { username: whatsapp, password }).pipe(
      tap((res: any) => {
        localStorage.setItem('lojista_access', res.accessToken);
        localStorage.setItem('lojista_refresh', res.refreshToken);

        const decoded: any = jwtDecode(res.accessToken);
        console.log('Decoded JWT (lojista):', decoded);
      })
    );
  }

  getAccessToken() {
    return localStorage.getItem('lojista_access');
  }

  getRefreshToken() {
    return localStorage.getItem('lojista_refresh');
  }

  logout() {
    localStorage.removeItem('lojista_access');
    localStorage.removeItem('lojista_refresh');
  }

  getUserId(): string | null {
    const token = this.getAccessToken();
    if (!token) return null;
    try {
      const decoded: any = jwtDecode(token);
      return decoded.sub;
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
}
