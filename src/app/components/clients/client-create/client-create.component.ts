import { Component, inject } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Client } from '@app/models/modelClient';
import { ClientsService } from '@app/services/clients.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-client-create',
  imports: [
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule
  ],
  templateUrl: './client-create.component.html',
  styleUrl: './client-create.component.css'
})
export class ClientCreateComponent {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(ClientsService);
  private readonly route = inject(Router);
  private readonly toast = inject(ToastService);

  readonly clientForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    profile: this.fb.control<string[]>(['CLIENTE'])
  });

  create(): void {
    if (this.clientForm.invalid) {
      return;
    }

    const client: Client = this.clientForm.getRawValue();
    this.service.create(client)
      .subscribe({
        next: () => {
          this.toast.success('Cliente cadastrado com sucesso!');
          this.route.navigate(['/clients']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao cadastrar cliente!';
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