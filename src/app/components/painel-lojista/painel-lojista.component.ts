import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthLojistaService } from '../../services/auth-lojista.service';
import { LojistaService } from '../../services/lojista.service';
import { Merchant } from '../../models/merchant.model';
import { NgFor, NgIf, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { VitrineService } from '../../services/vitrine.service';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria.model';

interface Store {
  id: number;
  name: string;
  category: string;
  description: string;
  whatsapp: string;
  active: boolean;
  visitsToday: number;
  totalVisits: number;
  contactsReceived: number;
  visitTrend: number;
  contactTrend: number;
}

@Component({
  selector: 'app-painel-lojista',
  imports: [ NgIf, SlicePipe, NgFor, FormsModule ],
  templateUrl: './painel-lojista.component.html',
  styleUrl: './painel-lojista.component.css'
})
export class PainelLojistaComponent implements OnInit {

  storeName = '';
  storeCategory = '';
  storeDescription? = '';
  whatsapp = '';
  visitCount = 0;

  stores: Store[] = [];
  currentStoreId: number | null = null;
  currentStore: Store | null = null;

  constructor(
    private authService: AuthLojistaService,
    private lojistaService: LojistaService,
    private vitrineService: VitrineService,
    private categoriaService: CategoriaService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const username = this.authService.getUserId();
    if (!username) {
      console.error('Nenhum lojista logado!');
      return;
    }

    this.lojistaService.getMerchantById(username).subscribe({
      next: (merchant: Merchant) => {
        this.storeName = merchant.storeName;
        this.storeCategory = merchant.category;
        this.storeDescription = merchant.storeDescription;
        this.whatsapp = merchant.whatsapp;
        this.visitCount = Math.floor(Math.random() * 200); // MOCK
      },
      error: (err) => {
        console.error('Erro ao buscar lojista', err);
      }
    });

    this.vitrineService.listarPorMerchant(username).subscribe({
      next: (vitrines) => {
        this.categoriaService.listarTodos().subscribe({
          next: (categorias) => {
            this.stores = vitrines.map(vitrine => {
              const categoria = categorias.find((cat: Categoria) => cat.pkCategoria === vitrine.pkCategoria);
              return {
                id: vitrine.pkLoja!,
                name: vitrine.nome,
                category: categoria ? categoria.nome : vitrine.pkCategoria.toString(),
                description: vitrine.descricao || '',
                whatsapp: this.whatsapp,
                active: true,
                visitsToday: Math.floor(Math.random() * 50), // MOCK
                totalVisits: Math.floor(Math.random() * 1000), // MOCK
                contactsReceived: Math.floor(Math.random() * 100), // MOCK
                visitTrend: Math.floor(Math.random() * 20) - 10, // MOCK
                contactTrend: Math.floor(Math.random() * 20) - 10 // MOCK
              };
            });
            if (this.stores.length > 0) {
              this.currentStoreId = this.stores[0].id;
              this.currentStore = this.stores[0];
            }
          },
          error: (err) => {
            console.error('Erro ao buscar categorias', err);
          }
        });
        return; // Para evitar execução do restante do callback original
      },
      error: (err) => {
        console.error('Erro ao carregar vitrines', err);
      }
    });
  }

  openTempStore() {
    //this.router.navigate(['/under-construction']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }

  onStoreChange() {
    this.currentStore = this.stores.find(store => store.id === this.currentStoreId) || null;
  }

  switchStore(storeId: number) {
    this.currentStoreId = storeId;
    this.onStoreChange();
  }

  createNewStore() {
    this.router.navigate(['/cadastro-vitrine']);
  }

  editStore() {
    alert('Função de editar vitrine em desenvolvimento 🚧');
  }

  deleteStore(storeId: number) {
    if (confirm('Tem certeza que deseja excluir esta vitrine?\nEsta ação não pode ser desfeita.')) {
    }
  }

  contactViaWhatsApp(whatsapp: string) {
    window.open(`https://wa.me/${whatsapp}`, '_blank');
  }

  viewStore() {
    const storeUrl = `https://pracinha.online/${this.generateSlug(this.storeName)}`;
    window.open(storeUrl, '_blank');
  }

  shareStore1() {
  }

  shareStore(store: Store) {
    // Lógica para compartilhar a vitrine
    const shareUrl = `https://pracinha.online/vitrine/${store.id}`;
    if (navigator.share) {
      navigator.share({
        title: store.name,
        text: store.description,
        url: shareUrl
      });
    } else {
      // Fallback para copiar para área de transferência
      navigator.clipboard.writeText(shareUrl);
      alert('Link copiado para área de transferência!');
    }
  }

  addProduct(storeId: number) {
    //this.router.navigate(['/under-construction', storeId]);
  }

  changeCover(storeId: number) {
    //this.router.navigate(['/under-construction', storeId, 'capa']);
  }

  manageQrCode(storeId: number) {
    //this.router.navigate(['/under-construction', storeId]);
  }

  viewReports(storeId: number) {
    //this.router.navigate(['/under-construction', storeId]);
  }

  private generateSlug(name: string): string {
    return name?.toLowerCase().replace(/\s+/g, '-');
  }

}
