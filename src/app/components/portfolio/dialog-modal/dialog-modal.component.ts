import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { modelhabilidadeData } from '../../../data/habilidadesData';
import { modelDialogData } from '../../../data/modelDialogData';

export interface ExperienciaItem {
  id: string;
  title: string;
  dataInicio: string;
  dataFim: string;
  status: string;
  cargo: string;
  atividades?: string[];
  descricao?: string;
}

export interface HabilidadeItem {
  id: string;
  habil: string;
  descricao2: string;
}

@Component({
  selector: 'app-dialog-modal',
  imports: [
    RouterModule,
    MatDialogModule,
    MatButtonModule
  ],
  templateUrl: './dialog-modal.component.html',
  styleUrl: './dialog-modal.component.css'
})
export class DialogModalComponent implements OnInit {

  id: string | null = '1';
  title = '';
  dataInicio = '';
  dataFim = '';
  status = '';
  cargo = '';
  atividades: string[] = [];
  descricao = '';

  capturaId: string | null = null;
  capturaHablidade: string | null = null;
  resp: string | null = null;

  displayExperiencia = 'article-row';
  buttonExp = 'buttonNone';
  displayHabilidade = 'article-row-2';
  buttonHabil = 'buttonNone1';

  list: ExperienciaItem[] = modelDialogData as ExperienciaItem[];
  listHabilidade: HabilidadeItem[] = modelhabilidadeData as HabilidadeItem[];
  listModal: ExperienciaItem[] = [];

  ngOnInit(): void {
    if (this.resp !== '1') {
      this.modalConhecimento();
    } else {
      this.modalExperiencia();
    }
  }

  modalExperiencia(): void {
    this.mudarDisplayHabilidade();
    this.list
      .filter(article => article.id === this.capturaId)
      .forEach(element => {
        this.title = element.title;
        this.dataInicio = element.dataInicio;
        this.dataFim = element.dataFim;
        this.status = element.status;
        this.cargo = element.cargo;
        this.atividades = element.atividades ?? [];
        this.descricao = element.descricao ?? '';
      });
  }

  modalConhecimento(): void {
    this.mudarDisplayExperiencia();
    this.listHabilidade
      .filter(article => article.id === this.capturaHablidade)
      .forEach(element => {
        this.title = element.habil;
        this.descricao = element.descricao2;
      });
  }

  mudarDisplayExperiencia(): void {
    this.displayExperiencia = 'none';
    this.buttonExp = 'none';
  }

  mudarDisplayHabilidade(): void {
    this.displayHabilidade = 'none';
    this.buttonHabil = 'none';
  }
}
