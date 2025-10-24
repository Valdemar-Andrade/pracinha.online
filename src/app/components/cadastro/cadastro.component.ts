import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { LojistaService } from '../../services/lojista.service';
import { AIService } from '../../services/ai.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CommonModule, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../models/categoria.model';

@Component({
  selector: 'app-cadastro',
  imports: [ ReactiveFormsModule, CommonModule, FormsModule, NgIf ],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css'],
  providers: [AIService]
})
export class CadastroComponent implements OnInit {
  currentStep = 1;
  totalSteps = 3;
  loading = false;
  showEmailField = false;
  generatingDescription = false;
  editingSlug = false;
  generatingPreview = false;
  aiSuggestedCategory: string | null = null;
  customSlug: string = '';

  categories: Categoria[] = [];
  loadingCategories = false;

  cadastroForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private lojistaService: LojistaService,
    private aiService: AIService,
    private categoriaService: CategoriaService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.cadastroForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      whatsapp: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Za-z])(?=.*\d).*$/)
      ]],
      confirmPassword: ['', Validators.required],
      storeName: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      email: ['', [Validators.email]],
      storeDescription: ['']
    });
  }

  ngOnInit(): void {
    this.carregarCategorias();
  }

  carregarCategorias() {
    this.loadingCategories = true;
    this.categoriaService.listarTodos().subscribe({
      next: (categorias) => {
        this.categories = categorias;
        this.loadingCategories = false;
      },
      error: (error) => {
        console.error('Erro ao carregar categorias:', error);
        this.snackBar.open('Erro ao carregar categorias.', 'Fechar', {
          duration: 3000
        });

        this.loadingCategories = false;
      }
    });
  }

  getCategoriaNomeById(id: number): string {
    const numericId = Number(id);
    const categoria = this.categories.find(cat => cat.pkCategoria === numericId);

    return categoria ? categoria.nome : 'Desconhecida';
  }

  // Validador personalizado para confirmar senha
  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ mismatch: true });
      return { mismatch: true };
    } else {
      if (confirmPassword && confirmPassword.errors?.['mismatch']) {
        delete confirmPassword.errors['mismatch'];
        if (Object.keys(confirmPassword.errors).length === 0) {
          confirmPassword.setErrors(null);
        }
      }
    }
    return null;
  }

  // Métodos para verificar força da senha
  getPasswordStrength(): string {
    const password = this.cadastroForm.get('password')?.value || '';
    if (password.length === 0) return 'empty';

    const hasLetters = /[A-Za-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const length = password.length;

    if (length >= 8 && hasLetters && hasNumbers && hasSpecial) return 'strong';
    if (length >= 6 && hasLetters && hasNumbers) return 'medium';
    return 'weak';
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    switch (strength) {
      case 'strong': return 'Senha forte ✓';
      case 'medium': return 'Senha média';
      case 'weak': return 'Senha fraca';
      default: return '';
    }
  }

  nextStep() {
    if (this.currentStep === 1) {
      const name = this.cadastroForm.get('name');
      const whatsapp = this.cadastroForm.get('whatsapp');
      const password = this.cadastroForm.get('password');
      const confirmPassword = this.cadastroForm.get('confirmPassword');

      // Verificar cada campo individualmente
      if (!name?.valid) {
        name?.markAsTouched();
      }

      if (!whatsapp?.valid) {
        whatsapp?.markAsTouched();
      }

      if (!password?.valid) {
        password?.markAsTouched();
      }

      if (!confirmPassword?.valid) {
        confirmPassword?.markAsTouched();
      }

      // Verificar se as senhas coincidem
      if (password?.value !== confirmPassword?.value) {
        this.cadastroForm.setErrors({ ...this.cadastroForm.errors, mismatch: true });
        confirmPassword?.setErrors({ ...confirmPassword.errors, mismatch: true });
        confirmPassword?.markAsTouched();
      }

      // Só avança se tudo estiver válido
      if (name?.valid && whatsapp?.valid && password?.valid &&
          confirmPassword?.valid && password?.value === confirmPassword?.value) {
        this.currentStep++;
      }

    } else if (this.currentStep === 2) {
      const storeName = this.cadastroForm.get('storeName');
      const category = this.cadastroForm.get('category');

      if (!storeName?.valid) {
        storeName?.markAsTouched();
      }

      if (!category?.valid) {
        category?.markAsTouched();
      }

      if (storeName?.valid && category?.valid) {
        this.currentStep++;
      }
    }
  }

  prevStep() {
    this.currentStep--;
  }

  toggleEmailField() {
    this.showEmailField = !this.showEmailField;
    if (!this.showEmailField) {
      this.cadastroForm.get('email')?.reset();
    }
  }

  /**
   * Gera uma descrição automática usando IA
   */
  generateDescription() {
    if (!this.f['storeName'].valid || !this.f['category'].valid) return;

    // Busca o nome da categoria baseado no ID selecionado
    const categoriaId = this.cadastroForm.value.category;
    const categoriaSelecionada = this.categories.find(cat => cat.pkCategoria?.toString() === categoriaId.toString());

    this.generatingDescription = true;

    if (!categoriaSelecionada) {
      this.snackBar.open('Categoria selecionada inválida.', 'Fechar', { duration: 3000 });
      this.generatingDescription = false;
      return;
    }

    this.aiService.generateDescription(
      this.cadastroForm.value.storeName,
      categoriaSelecionada.nome
    ).subscribe({
      next: (description) => {
        this.cadastroForm.patchValue({ storeDescription: description });
        this.generatingDescription = false;
      },
      error: (error) => {
        console.error('Erro ao gerar descrição:', error);
        this.snackBar.open('Erro ao gerar descrição automática', 'Fechar', { duration: 3000 });
        this.generatingDescription = false;
      }
    });
  }

  /**
   * Sugere categoria baseada no nome da loja
   */
  suggestCategory() {
    const storeName = this.cadastroForm.value.storeName;
    if (!storeName) return;

    this.aiService.suggestCategory(storeName).subscribe({
      next: (category) => {
        this.aiSuggestedCategory = category;
        this.cadastroForm.patchValue({ category });
        this.snackBar.open(`Categoria sugerida: ${category}`, 'Fechar', { duration: 3000 });
      },
      error: (error) => {
        console.error('Erro ao sugerir categoria:', error);
      }
    });
  }

  /**
   * Gera um slug amigável para a URL
   */
  generateSlug(storeName: string): string {
    if (this.customSlug) return this.customSlug;

    return storeName
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // Remove acentos
      .replace(/[^\w\s-]/g, '') // Remove caracteres especiais
      .replace(/\s+/g, '-') // Substitui espaços por hífens
      .substring(0, 30); // Limita o tamanho
  }

  /**
   * Ativado quando o nome da loja muda
   */
  onStoreNameChange() {
    this.aiSuggestedCategory = null; // Reseta sugestão de categoria
    this.generatingPreview = true;

    // Simula um delay para gerar a prévia
    setTimeout(() => {
      this.generatingPreview = false;
    }, 800);
  }

  /**
   * Ativa a edição do slug personalizado
   */
  editSlug() {
    this.editingSlug = true;
    this.customSlug = this.generateSlug(this.cadastroForm.value.storeName);
  }

  /**
   * Salva o slug personalizado
   */
  saveSlug() {
    this.editingSlug = false;
    // Remove caracteres inválidos do slug customizado
    this.customSlug = this.customSlug
      .toLowerCase()
      .replace(/[^\w-]/g, '-')
      .replace(/-+/g, '-');
  }

  /**
   * Retorna cor baseada na categoria para a prévia
   */
  getCategoryColor(): string {
    const category = this.cadastroForm.value.category;
    const colors: {[key: string]: string} = {
      'Alimentos e Bebidas': '#ff7043',
      'Moda e Acessórios': '#ab47bc',
      'Artesanato': '#26a69a',
      'Serviços': '#42a5f5',
      'Casa e Decoração': '#66bb6a',
      'Outros': '#78909c'
    };

    return colors[category] || '#1976d2';
  }

  formatWhatsApp(event: any) {
    const input = event.target;
    let value = input.value.replace(/\D/g, '');

    if (value.length > 9) {
      value = value.substring(0, 9);
    }

    if (value.length > 0) {
      //value = `(${value.substring(0, 2)}) ${value.substring(2, 7)}-${value.substring(7, 11)}`;
      value = value.substring(0, 9);
    }

    this.cadastroForm.get('whatsapp')?.setValue(value, { emitEvent: false });
  }

  onSubmit() {
    if (this.cadastroForm.valid) {
      this.loading = true;

      const formData = {
        ...this.cadastroForm.value,
        category: this.cadastroForm.value.category,
        whatsapp: this.cadastroForm.value.whatsapp.replace(/\D/g, ''),
        email: this.cadastroForm.value.email || null // Envia null se email estiver vazio
      };

      this.lojistaService.cadastrarLojista(formData).subscribe({
        next: (response) => {
          this.loading = false;
          this.snackBar.open('Cadastro realizado com sucesso!', 'Fechar', { duration: 5000 });
          this.router.navigate(['/login']);
        },
        error: (error) => {
          this.loading = false;
          let errorMessage = 'Erro ao cadastrar. Tente novamente.';

          if (error.status === 409) {
            errorMessage = error.error.message || 'WhatsApp ou e-mail já cadastrado.';
          }

          this.snackBar.open(errorMessage, 'Fechar', { duration: 5000 });
        }
      });
    } else {
      this.markAllAsTouched();
    }
  }

  markAllAsTouched() {
    Object.values(this.cadastroForm.controls).forEach(control => {
      control.markAsTouched();
    });
  }

  get f() {
    return this.cadastroForm.controls;
  }
}
