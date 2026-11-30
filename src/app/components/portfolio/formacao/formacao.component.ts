import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CursoItem, CursosData } from '../../../data/cursosData';
import { CursosResumoComponent } from './cursos-resumo/cursos-resumo.component';

@Component({
  selector: 'app-formacao',
  imports: [RouterLink, CursosResumoComponent],
  templateUrl: './formacao.component.html',
  styleUrl: './formacao.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FormacaoComponent {
  readonly listaCursos: readonly CursoItem[] = CursosData;
}