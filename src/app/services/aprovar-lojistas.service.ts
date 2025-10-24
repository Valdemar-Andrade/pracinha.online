import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Merchant {
  pkMerchant: number;
  name: string;
  email?: string;
  whatsapp: string;
  storeName: string;
  storeDescription?: string;
  category: string;
  aprovado: boolean;
}

@Injectable({ providedIn: 'root' })
export class AprovarLojistasService {
  private http = inject(HttpClient);

  private baseUrl = 'http://localhost:8081/admin/lojistas';

  listarPendentes(): Observable<Merchant[]> {
    return this.http.get<Merchant[]>(`${this.baseUrl}/pendentes`);
  }

  aprovar(id: number): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}/${id}/aprovar`, {});
  }

  rejeitar(id: number): Observable<void> {
    return this.http.post<void>(`${this.baseUrl}/${id}/rejeitar`, {});
  }
}
