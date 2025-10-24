import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AIService } from '../../services/ai.service';
import { CategoriaService } from '../../services/categoria.service';
import { VitrineService } from '../../services/vitrine.service';
import { NgFor, NgIf } from '@angular/common';
import { Categoria } from '../../models/categoria.model';
import { AuthLojistaService } from '../../services/auth-lojista.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-criar-vitrine',
  imports: [ NgIf, NgFor, ReactiveFormsModule ],
  templateUrl: './criar-vitrine.component.html',
  styleUrl: './criar-vitrine.component.css'
})
export class CriarVitrineComponent implements OnInit {

  currentStep = 1;
  vitrineForm: FormGroup;
  loading = false;
  generatingDescription = false;
  aiSuggestedCategory: string | null = null;
  categories: Categoria[] = [];
  loadingCategories = true;

  constructor(
    private fb: FormBuilder,
    private categoriaService: CategoriaService,
    private aiService: AIService,
    private vitrineService: VitrineService,
    private authService: AuthLojistaService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    const username = this.authService.getUserId();
    this.vitrineForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],            // storeName → nome
      pkCategoria: ['', Validators.required],                           // category → pkCategoria
      descricao: [''],                                                  // storeDescription → descricao
      whatsapp: [username, Validators.required]                           // precisa setar o merchant logado
    });
  }

  ngOnInit(): void {
    this.carregarCategorias();
  }

  carregarCategorias() {
    this.categoriaService.listarTodos().subscribe({
      next: (categorias) => {
        this.categories = categorias;
        this.loadingCategories = false;
      },
      error: (error) => {
        console.error('Erro ao carregar categorias:', error);
        this.loadingCategories = false;
      }
    });
  }

  nextStep() {
    if (this.currentStep === 1) {
      const nome = this.vitrineForm.get('nome');
      const categoria = this.vitrineForm.get('pkCategoria');

      if (!nome?.valid) {
        nome?.markAsTouched();
      }

      if (!categoria?.valid) {
        categoria?.markAsTouched();
      }

      if (nome?.valid && categoria?.valid) {
        this.currentStep++;
      }
    }
  }

  prevStep() {
    this.currentStep--;
  }

  suggestCategory() {
    const storeName = this.vitrineForm.value.nome;
    if (!storeName) return;

    this.aiService.suggestCategory(storeName).subscribe({
      next: (categoriaSugerida) => {
        // Encontra a categoria correspondente pelo nome
        const categoria = this.categories.find(
          cat => cat.nome.toLowerCase() === categoriaSugerida.toLowerCase()
        );

        if (categoria) {
          this.aiSuggestedCategory = categoria.nome;
          if (categoria.pkCategoria !== undefined && categoria.pkCategoria !== null) {
            this.vitrineForm.patchValue({ pkCategoria: categoria.pkCategoria.toString() });
          }
        }
      },
      error: (error) => {
        console.error('Erro ao sugerir categoria:', error);
      }
    });
  }

  generateDescription() {
    if (!this.f['nome'].valid || !this.f['pkCategoria'].valid) return;

    // Busca o nome da categoria baseado no ID selecionado
    const categoriaId = this.vitrineForm.value.pkCategoria;
    const categoriaSelecionada = this.categories.find(
      cat => cat.pkCategoria !== undefined && cat.pkCategoria.toString() === categoriaId.toString()
    );

    if (!categoriaSelecionada) return;

    this.generatingDescription = true;

    this.aiService.generateDescription(
      this.vitrineForm.value.nome,
      categoriaSelecionada.nome
    ).subscribe({
      next: (description) => {
        this.vitrineForm.patchValue({ descricao: description });
        this.generatingDescription = false;
      },
      error: (error) => {
        console.error('Erro ao gerar descrição:', error);
        this.generatingDescription = false;
      }
    });
  }

  onSubmit() {
    if (this.vitrineForm.valid) {
      this.loading = true;

      this.vitrineService.criarVitrine(this.vitrineForm.value).subscribe({
        next: (response) => {
          this.loading = false;
          this.router.navigate(['/lojista/painel']);
        },
        error: (error) => {
          this.loading = false;

          this.snackBar.open('Erro ao criar vitrine. Tente novamente.', 'Fechar', {
            duration: 4000,
            verticalPosition: 'bottom'
          });
          console.error('Erro ao criar vitrine:', error);
        }
      });
    } else {
      this.markAllAsTouched();
    }
  }

  markAllAsTouched() {
    Object.values(this.vitrineForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  get f() {
    return this.vitrineForm.controls;
  }

  getCategoryNameById(categoryId: string): string {
    const categoria = this.categories.find(
      cat => cat.pkCategoria?.toString() === categoryId.toString()
    );
    return categoria ? categoria.nome : 'Categoria não encontrada';
  }
}
