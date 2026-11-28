import { Component, OnInit, viewChild, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterModule } from '@angular/router';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import {
  ServicePet,
  formatServicePetPriority,
  formatServicePetStatus
} from '@app/models/modelServicePet';
import { ServicePetService } from '@app/services/service-pet.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-service-pet-list',
  imports: [
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatFormFieldModule,
    MatInputModule,
    MatRadioModule,
    MatButtonModule
  ],
  templateUrl: './service-pet-list.component.html',
  styleUrl: './service-pet-list.component.css'
})
export class ServicePetListComponent implements OnInit {
  ELEMENT_DATA:    ServicePet[] = []
  FILTER_SERVICE: ServicePet [] = []

  displayedColumns: string[] = ['id', 'title', 'client', 'employee', 'priority', 'status', 'openDate', 'closingDate', 'comments', 'acoes'];
  dataSource = new MatTableDataSource<ServicePet>(this.ELEMENT_DATA);

  readonly paginator = viewChild(MatPaginator);

  private readonly service = inject(ServicePetService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  ngOnInit(): void {
    this.findAll();
  }

  findAll(): void{
    this.service.findAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          this.ELEMENT_DATA = resposta;
          this.dataSource = new MatTableDataSource<ServicePet>(this.ELEMENT_DATA);
          this.dataSource.paginator = this.paginator() ?? null;
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao listar serviços!');
        }
      });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  retornaPrioridade(priority: number | string): string {
    return formatServicePetPriority(priority);
  }

  retornaStatus(status: number | string): string {
    return formatServicePetStatus(status);
  }

  filterByStatus(status: number | string): void {
    this.FILTER_SERVICE = this.ELEMENT_DATA.filter(element => String(element.status) === String(status));
    this.dataSource = new MatTableDataSource<ServicePet>(this.FILTER_SERVICE);
    this.dataSource.paginator = this.paginator() ?? null;
  }

  refreshLimpar(): void {
    location.reload();
  }
}
