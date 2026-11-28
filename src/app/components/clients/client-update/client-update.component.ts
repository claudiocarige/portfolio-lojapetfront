import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Client } from '@app/models/modelClient';
import { ClientsService } from '@app/services/clients.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-client-update',
  imports: [RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './client-update.component.html',
  styleUrl: './client-update.component.css'
})
export class ClientUpdateComponent implements OnInit {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(ClientsService);
  private readonly route = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  private clientId: number | string = '';
  private criationDate?: string;

  readonly clientForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    profile: this.fb.control<string[]>([])
  });

  ngOnInit(): void {
    this.clientId = this.activeRoute.snapshot.paramMap.get('id') ?? '';
    this.findById();
  }

  findById(): void {
    this.service.findById(this.clientId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          this.criationDate = resposta.criationDate;
          this.clientForm.patchValue({
            name: resposta.name || '',
            cpf: resposta.cpf || '',
            email: resposta.email || '',
            password: resposta.password || '',
            profile: [...(resposta.profile || ['CLIENTE'])]
          });
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao carregar dados do cliente!');
        }
      });
  }

  update(): void {
    if (this.clientForm.invalid) {
      return;
    }

    const updatedClient: Client = {
      id: this.clientId,
      criationDate: this.criationDate,
      ...this.clientForm.getRawValue()
    };

    this.service.update(updatedClient)
      .subscribe({
        next: () => {
          this.toast.success('Cliente atualizado com sucesso!');
          this.route.navigate(['/clients']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao atualizar cliente!';
          this.toast.error(msg);
        }
      });
  }

  addPerfil(profile: any): void {
    const currentProfiles = this.clientForm.controls.profile.value;
    if (currentProfiles.includes(profile)) {
      this.clientForm.controls.profile.setValue(currentProfiles.filter(p => p !== profile));
    } else {
      this.clientForm.controls.profile.setValue([...currentProfiles, profile]);
    }
  }
}

