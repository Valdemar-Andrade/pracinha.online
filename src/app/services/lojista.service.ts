import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Merchant } from '../models/merchant.model';

@Injectable({
  providedIn: 'root'
})
export class LojistaService {
  private baseUrl = 'http://localhost:8081/api/merchants';

  constructor(private http: HttpClient) { }

  cadastrarLojista(merchant: Merchant): Observable<Merchant> {
    const payload = {
      ...merchant,
      email: merchant.email || null
    };
    return this.http.post<Merchant>(`${this.baseUrl}`, payload);
  }

  verificarWhatsAppExistente(whatsapp: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/verificar-whatsapp/${whatsapp}`);
  }

  verificarEmailExistente(email: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.baseUrl}/verificar-email/${email}`);
  }

  getMerchantById(id: string): Observable<Merchant> {
    return this.http.get<Merchant>(`${this.baseUrl}/${id}`);
  }
}
