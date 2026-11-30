import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sobremim',
  imports: [RouterLink],
  templateUrl: './sobremim.component.html',
  styleUrl: './sobremim.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SobremimComponent {}