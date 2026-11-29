import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatRippleModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

interface PortfolioCardItem {
  readonly route: string;
  readonly icon: string;
  readonly label: string;
  readonly tooltip: string;
}

@Component({
  selector: 'app-portfolio-home',
  imports: [
    RouterLink,
    MatIconModule,
    MatRippleModule,
    MatTooltipModule
  ],
  templateUrl: './portfolio-home.component.html',
  styleUrl: './portfolio-home.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PortfolioHomeComponent {
  readonly items: readonly PortfolioCardItem[] = [
    {
      route: 'sobremim',
      icon: 'person',
      label: 'Sobre Mim',
      tooltip: 'Sobre Mim'
    },
    {
      route: 'habilidades',
      icon: 'psychology',
      label: 'Habilidades',
      tooltip: 'Habilidades'
    },
    {
      route: 'formacao',
      icon: 'school',
      label: 'Formação',
      tooltip: 'Formação'
    },
    {
      route: 'experiencias',
      icon: 'work',
      label: 'Experiências',
      tooltip: 'Experiências'
    }
  ];
}
