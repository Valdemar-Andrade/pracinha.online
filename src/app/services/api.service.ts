import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Merchant } from '../models/merchant.model';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  registerMerchant(merchant: Merchant): Observable<Merchant> {
    return this.http.post<Merchant>(`${this.baseUrl}/merchants`, merchant);
  }

  getMerchant(merchantId: string): Observable<Merchant> {
    return this.http.get<Merchant>(`${this.baseUrl}/merchants/${merchantId}`);
  }

  getProductsByMerchantId(id: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products/merchants/${id}`);
  }

  addProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, product);
  }
}
