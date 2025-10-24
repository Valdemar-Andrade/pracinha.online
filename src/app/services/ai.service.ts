import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AIService {

  constructor(private http: HttpClient) { }

  /**
   * Gera descrição automática para a loja
   */
  generateDescription(storeName: string, category: string): Observable<string> {
    // Implementação real faria uma chamada HTTP para o backend
    // Esta é uma implementação mock para demonstração
    const mockDescriptions: {[key: string]: string} = {
      'Alimentos e Bebidas': `Loja especializada em ${storeName}, oferecendo os melhores produtos da categoria ${category} com qualidade e sabor incomparáveis.`,
      'Moda e Acessórios': `${storeName} traz as últimas tendências em ${category} para você se destacar com estilo e elegância.`,
      'Artesanato': `Trabalhos artesanais únicos e personalizados. ${storeName} cria peças especiais em ${category} com muito amor e dedicação.`,
      'Serviços': `${storeName} oferece serviços profissionais em ${category}, com qualidade garantida e atendimento personalizado.`,
      'default': `${storeName} é sua melhor opção em ${category}, com produtos e serviços de alta qualidade.`
    };

    const description = mockDescriptions[category] || mockDescriptions['default'];
    return of(description).pipe(delay(1000)); // Simula delay de rede
  }

  /**
   * Sugere categoria baseada no nome da loja
   */
  suggestCategory(storeName: string): Observable<string> {
    // Implementação mock - na prática, isso viria de uma API de IA
    const name = storeName.toLowerCase();
    let suggestedCategory = 'Outros';

    if (name.includes('comida') || name.includes('alimento') || name.includes('bebida') || name.includes('doces')) {
      suggestedCategory = 'Alimentos e Bebidas';
    } else if (name.includes('moda') || name.includes('roupa') || name.includes('acessório')) {
      suggestedCategory = 'Moda e Acessórios';
    } else if (name.includes('artesanato') || name.includes('handmade') || name.includes('feito à mão')) {
      suggestedCategory = 'Artesanato';
    } else if (name.includes('serviço') || name.includes('conserto') || name.includes('manutenção')) {
      suggestedCategory = 'Serviços';
    } else if (name.includes('casa') || name.includes('decor') || name.includes('móvel')) {
      suggestedCategory = 'Casa e Decoração';
    }

    return of(suggestedCategory).pipe(delay(800)); // Simula delay de rede
  }
}
