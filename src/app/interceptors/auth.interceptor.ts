import { inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, switchMap, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { AuthSecurityService } from '../services/auth-security.service';
import { AuthLojistaService } from '../services/auth-lojista.service';

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authSecurity = inject(AuthSecurityService);
  const authLojista = inject(AuthLojistaService);
  const http = inject(HttpClient);
  const router = inject(Router);

  // Ignora login e refresh
  if (req.url.includes('/auth/login') || req.url.includes('/auth/refresh')) {
    return next(req);
  }

  // Verifica qual token usar (lojista ou admin/root)
  const token = authSecurity.getAccessToken() || authLojista.getAccessToken();

  const authReq = token
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req;

  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        // tenta refresh
        const refreshToken =
          authSecurity.getRefreshToken() || authLojista.getRefreshToken();

        if (refreshToken) {
          return http
            .post<any>('http://localhost:8080/service-security/auth/refresh', {
              refreshToken,
            })
            .pipe(
              switchMap((res) => {
                // salvar novo access token
                if (authSecurity.getRefreshToken()) {
                  localStorage.setItem('auth_access', res.accessToken);
                } else {
                  localStorage.setItem('lojista_access', res.accessToken);
                }

                // repetir request original com novo token
                const retryReq = req.clone({
                  setHeaders: { Authorization: `Bearer ${res.accessToken}` },
                });
                return next(retryReq);
              }),
              catchError(() => {
                // refresh falhou → desloga
                authSecurity.logout();
                authLojista.logout();
                router.navigateByUrl('/');
                return throwError(() => err);
              })
            );
        } else {
          authSecurity.logout();
          authLojista.logout();
          router.navigateByUrl('/');
        }
      }
      return throwError(() => err);
    })
  );
};
