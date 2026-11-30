import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CursoItem } from '../../../../data/cursosData';

@Component({
  selector: 'app-cursos-resumo',
  templateUrl: './cursos-resumo.component.html',
  styleUrl: './cursos-resumo.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CursosResumoComponent {
  readonly cursos = input.required<readonly CursoItem[]>();
  readonly totalHoras = computed(() =>
    this.cursos().reduce(
      (total, curso) => total + Number.parseFloat(curso.cargaHoraria.replace(',', '.')),
      0
    )
  );
  readonly totalHorasFormatado = computed(() => this.totalHoras().toLocaleString('pt-BR'));
}