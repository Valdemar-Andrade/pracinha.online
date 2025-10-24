import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-under-construction',
  imports: [],
  templateUrl: './under-construction.component.html',
  styleUrl: './under-construction.component.css'
})
export class UnderConstructionComponent {
  constructor(private router: Router) { }

  // Método para redirecionar para a página de "Em Construção"
  // Pode ser chamado em um evento, como um clique em um botão
  goToUnderConstruction() {
    this.router.navigate(['/under-construction']);
  }

  gotToHome() {
    this.router.navigate(['/']);
  }
}
