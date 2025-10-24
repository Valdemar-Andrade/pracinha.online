import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-form.component.html',
  styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {

  productForm: FormGroup;
  merchantId!: number;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0.01)]],
      description: [''],
      imageUrl: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.merchantId = +this.route.snapshot.params['merchantId']; // Captura o ID da URL
  }

  onSubmit() {
    if (this.productForm.valid) {
      const product: Product = {
        ...this.productForm.value,
        merchantId: this.merchantId // Associa ao lojista
      };

      this.apiService.addProduct(product).subscribe({
        next: () => {
          alert('Produto cadastrado com sucesso!');
          this.router.navigate(['/vitrine', this.merchantId]); // Volta para a vitrine
        },
        error: (err) => {
          console.error('Erro ao cadastrar:', err);
          alert('Erro no cadastro. Tente novamente.');
        }
      });
    }
  }

}
