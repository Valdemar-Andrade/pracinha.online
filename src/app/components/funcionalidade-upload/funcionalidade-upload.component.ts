import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from '../shared/header/header.component';

@Component({
  selector: 'app-funcionalidade-upload',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule, HeaderComponent],
  templateUrl: './funcionalidade-upload.component.html',
  styleUrls: ['./funcionalidade-upload.component.css'],
})
export class FuncionalidadeUploadComponent {
  uploadForm: FormGroup;
  selectedFile: File | null = null;
  uploadSuccess = false;
  uploadError = false;
  message = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.uploadForm = this.fb.group({});
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    this.selectedFile = file;
  }

  onUpload() {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    this.http.post('http://localhost:8080/service-security/funcionalidades/importar', formData, { responseType: 'text' })
      .subscribe({
        next: (res) => {
          this.uploadSuccess = true;
          this.uploadError = false;
          this.message = res;
          this.selectedFile = null;
        },
        error: (err) => {
          this.uploadSuccess = false;
          this.uploadError = true;
          this.message = err.error;
        },
      });
  }
}
