import { ChangeDetectionStrategy, Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ApiError } from '@app/models/api-error';
import {
  ServicePet,
  formatServicePetPriority,
  formatServicePetStatus
} from '@app/models/modelServicePet';
import { ServicePetService } from '@app/services/service-pet.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-service-pet-delete',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './service-pet-delete.component.html',
  styleUrl: './service-pet-delete.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ServicePetDeleteComponent implements OnInit {

  private readonly servicePetService = inject(ServicePetService);
  private readonly router = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  private serviceId: number | string = '';

  readonly servicePet = signal<ServicePet>({
    priority: '',
    status: '',
    title: '',
    comments: '',
    client: '',
    employee: '',
    nameClient: '',
    nameEmploye: ''
  });

  readonly checkControl = new FormControl('', { nonNullable: true });
  private readonly checkValue = toSignal(this.checkControl.valueChanges, { initialValue: '' });

  readonly statusLabel = computed(() =>
    this.servicePet().status !== '' ? formatServicePetStatus(this.servicePet().status) : ''
  );

  readonly priorityLabel = computed(() =>
    this.servicePet().priority !== '' ? formatServicePetPriority(this.servicePet().priority) : ''
  );

  readonly canDelete = computed(() => {
    const title = this.servicePet().title;
    return title.length > 0 && title === this.checkValue();
  });

  ngOnInit(): void {
    this.serviceId = this.activeRoute.snapshot.paramMap.get('id') ?? '';
    this.findById();
  }

  findById(): void {
    this.servicePetService.findById(this.serviceId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          this.servicePet.set(resposta);
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao carregar dados do serviço!');
        }
      });
  }

  delete(): void {
    if (!this.canDelete()) {
      return;
    }

    this.servicePetService.delete(this.serviceId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.toast.success('Serviço excluído com sucesso!');
          this.router.navigate(['/services']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao excluir serviço!';
          this.toast.error(msg);
        }
      });
  }
}
