import { Component, OnInit, viewChild, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { Client } from '@app/models/modelClient';
import { ClientsService } from '@app/services/clients.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-client-list',
  imports: [MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatButtonModule, RouterModule],
  templateUrl: './client-list.component.html',
  styleUrl: './client-list.component.css'
})
export class ClientListComponent implements OnInit {

  private readonly service = inject(ClientsService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);
  readonly paginator = viewChild(MatPaginator);

  ELEMENT_DATA: Client[] = []

  displayedColumns: string[] = ['id', 'nome', 'email', 'cpf', 'acoes'];
  dataSource = new MatTableDataSource<Client>(this.ELEMENT_DATA);

  ngOnInit(): void {
    this.findAll();
  }

  findAll() {
    this.service.findAll()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          this.ELEMENT_DATA = resposta;
          this.dataSource = new MatTableDataSource<Client>(this.ELEMENT_DATA);
          this.dataSource.paginator = this.paginator() ?? null;
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao listar clientes!');
        }
      });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}
