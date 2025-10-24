import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AprovarLojistasService } from '../../services/aprovar-lojistas.service';
import { HeaderAdminComponent } from '../shared/header-admin/header-admin.component';

interface Merchant {
  pkMerchant: number;
  name: string;
  email?: string;
  whatsapp: string;
  storeName: string;
  storeDescription?: string;
  category: string;
  aprovado: boolean;
  _open?: boolean; // usado só para abrir/fechar na UI
}

@Component({
  selector: 'app-aprovar-lojistas',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderAdminComponent, NgIf],
  templateUrl: './aprovar-lojistas.component.html',
  styleUrls: ['./aprovar-lojistas.component.css'],
})
export class AprovarLojistasComponent implements OnInit {
  private service = inject(AprovarLojistasService);

  // state
  loading = signal(true);
  errorMessage = signal('');
  successMessage = signal('');

  lojistas = signal<Merchant[]>([]);
  filtro = signal('');
  paginaAtual = signal(1);
  itensPorPagina = signal(10);

  // derivados
  filtrados = computed(() => {
    const f = this.filtro().toLowerCase().trim();
    if (!f) return this.lojistas();
    return this.lojistas().filter(m =>
      [m.name, m.whatsapp, m.storeName, m.category, m.email ?? '']
        .join(' ')
        .toLowerCase()
        .includes(f)
    );
  });

  totalPaginas = computed(() => {
    const total = Math.ceil(this.filtrados().length / this.itensPorPagina());
    return total || 1;
  });

  pagina = computed(() => {
    const start = (this.paginaAtual() - 1) * this.itensPorPagina();
    return this.filtrados().slice(start, start + this.itensPorPagina());
  });

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.service.listarPendentes().subscribe({
      next: (data) => {
        this.lojistas.set(data ?? []);
        this.paginaAtual.set(1);
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Erro ao carregar solicitações pendentes.');
        this.loading.set(false);
      }
    });
  }

  aplicarFiltro(): void {
    this.paginaAtual.set(1);
  }

  mudarPagina(p: number) {
    if (p < 1 || p > this.totalPaginas()) return;
    this.paginaAtual.set(p);
  }

  aprovar(merchant: Merchant): void {
    if (!confirm(`Aprovar o lojista "${merchant.name}"?`)) return;
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.service.aprovar(merchant.pkMerchant).subscribe({
      next: () => {
        this.successMessage.set('Lojista aprovado com sucesso!');
        // remove da lista local
        this.lojistas.set(this.lojistas().filter(m => m.pkMerchant !== merchant.pkMerchant));
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Falha ao aprovar lojista.');
        this.loading.set(false);
      }
    });
  }

  rejeitar(merchant: Merchant): void {
    if (!confirm(`Rejeitar o lojista "${merchant.name}"? Esta ação é irreversível.`)) return;
    this.loading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');
    this.service.rejeitar(merchant.pkMerchant).subscribe({
      next: () => {
        this.successMessage.set('Lojista rejeitado com sucesso!');
        // remove da lista local
        this.lojistas.set(this.lojistas().filter(m => m.pkMerchant !== merchant.pkMerchant));
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.errorMessage.set('Falha ao rejeitar lojista.');
        this.loading.set(false);
      }
    });
  }

  // UX: abre/fecha detalhes no acordeão
  toggleDetails(merchant: Merchant) {
    merchant._open = !merchant._open;
  }

  trackById = (_: number, merchant: Merchant) => merchant.pkMerchant;
}
