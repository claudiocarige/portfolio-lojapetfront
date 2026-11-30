import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { modelDialogData } from '../../../data/modelDialogData';

@Component({
  selector: 'app-experiencias',
  imports: [RouterLink, MatFormFieldModule, MatSelectModule],
  templateUrl: './experiencias.component.html',
  styleUrl: './experiencias.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ExperienciasComponent {
  readonly experiences = modelDialogData;
  readonly selectedId = signal(this.experiences[0]?.id ?? '');
  readonly selectedExperience = computed(() =>
    this.experiences.find(experience => experience.id === this.selectedId())
  );
}