import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Client } from '@app/models/modelClient';
import { ClientsService } from '@app/services/clients.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-client-delete',
  imports: [RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './client-delete.component.html',
  styleUrl: './client-delete.component.css'
})
export class ClientDeleteComponent implements OnInit {

  private readonly service = inject(ClientsService);
  private readonly route = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  client: Client = {
    id:           '',
    name:         '',
    cpf:          '',
    email:        '',
    password:     '',
    profile:      [],
    criationDate: ''
  }

  readonly checkControl = new FormControl('', { nonNullable: true });

  ngOnInit(): void {
    this.client.id = this.activeRoute.snapshot.paramMap.get('id') ?? '';
    this.findById();
  }

  findById() {
    this.service.findById(this.client.id ?? '')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          resposta.profile = [];
          this.client = resposta;
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao carregar dados do cliente!');
        }
      });
  }

  delete(): void {
    this.service.delete(this.client.id ?? '')
      .subscribe({
        next: () => {
          this.toast.success('Cliente excluído com sucesso!');
          this.route.navigate(['/clients']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao deletar cliente!';
          this.toast.error(msg);
        }
      });
  }

  validation(): boolean {
    return this.client.name.length > 0 && this.client.name === this.checkControl.value;
  }
}