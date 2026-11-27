import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CursosData } from '../../../data/cursosData';

export interface CursoItem {
  title: string;
  local: string;
  status: string;
  data: string;
  linguagens: string[];
}

@Component({
  selector: 'app-formacao',
  imports: [
    RouterModule
  ],
  templateUrl: './formacao.component.html',
  styleUrl: './formacao.component.css'
})
export class FormacaoComponent {

  displayFormacao = 'container-formação';
  displayCursos = 'container-cursos';
  displayTitle = 'subtitle';

  listaCursos: CursoItem[] = CursosData;

  openCursos(): void {
    this.displayFormacao = 'none';
    this.displayCursos = 'inline-flex';
    this.displayTitle = 'block';
  }

  openFormacao(): void {
    this.displayCursos = 'none';
    this.displayFormacao = 'block';
    this.displayTitle = 'none';
  }
}
