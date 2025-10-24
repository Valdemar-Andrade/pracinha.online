import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Conta {
  pkConta: number;
  nome: string;
  username: string;
  senha: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContasService {
  private apiUrl = 'http://localhost:8080/service-security/contas';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<Conta[]> {
    return this.http.get<Conta[]>(this.apiUrl);
  }

  salvar(conta: Conta): Observable<Conta> {
    return this.http.post<Conta>(this.apiUrl, conta);
  }

  atualizar(id: number, conta: Conta): Observable<Conta> {
    return this.http.put<Conta>(`${this.apiUrl}/${id}`, conta);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
