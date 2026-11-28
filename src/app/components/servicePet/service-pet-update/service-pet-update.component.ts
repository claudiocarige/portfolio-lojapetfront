import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Client } from '@app/models/modelClient';
import { Employee } from '@app/models/modelEmployee';
import { ServicePet } from '@app/models/modelServicePet';
import { ClientsService } from '@app/services/clients.service';
import { EmployeesService } from '@app/services/employees.service';
import { ServicePetService } from '@app/services/service-pet.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-service-pet-update',
  imports: [
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './service-pet-update.component.html',
  styleUrl: './service-pet-update.component.css'
})
export class ServicePetUpdateComponent implements OnInit {

  servicePet: ServicePet = {
    priority:     "",
    status:       "",
    title:        "",
    comments:     "",
    client:       "",
    employee:     "", 
    nameClient:   "",
    nameEmploye:  ""
  }
clientList:     Client [] = []
employeeList: Employee [] = []

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly clientService = inject(ClientsService);
  private readonly employeeService = inject(EmployeesService);
  private readonly servicePetService = inject(ServicePetService);
  private readonly route = inject(Router);
  private readonly actvateRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  readonly servicePetForm = this.fb.group({
    priority: ['', [Validators.required]],
    status: ['', [Validators.required]],
    title: ['', [Validators.required, Validators.minLength(4)]],
    client: this.fb.control<number | string>('', [Validators.required]),
    employee: this.fb.control<number | string>('', [Validators.required]),
    comments: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit(): void {
    this.servicePet.id = this.actvateRoute.snapshot.paramMap.get('id') ?? '';
    this.loadInitialData();
  }

  loadInitialData(): void {
    forkJoin({
      clients: this.clientService.findAll(),
      employees: this.employeeService.findAll(),
      servicePet: this.servicePetService.findById(this.servicePet.id ?? '')
    })
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: ({ clients, employees, servicePet }) => {
        this.clientList = clients;
        this.employeeList = employees;
        this.servicePet = servicePet;
        this.servicePetForm.patchValue({
          priority: String(servicePet.priority),
          status: String(servicePet.status),
          title: servicePet.title,
          client: servicePet.client,
          employee: servicePet.employee,
          comments: servicePet.comments
        });
      },
      error: (ex: ApiError) => {
        this.toast.error(ex.error?.message || 'Erro ao carregar dados do serviço!');
      }
    });
  }

  update(): void {
    if (this.servicePetForm.invalid) {
      return;
    }

    const updatedServicePet: ServicePet = {
      ...this.servicePet,
      ...this.servicePetForm.getRawValue()
    };

    this.servicePetService.update(updatedServicePet)
      .subscribe({
        next: () => {
          this.toast.success('Serviço atualizado com sucesso!');
          this.route.navigate(['/services']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao atualizar serviço!';
          this.toast.error(msg);
        }
      });
  }

  private static readonly PRIORIDADE_MAP: Record<string, string> = {
    '0': 'BAIXA',
    '1': 'MEDIA',
    '2': 'ALTA'
  };

  private static readonly STATUS_MAP: Record<string, string> = {
    '0': 'ABERTO',
    '1': 'ANDAMENTO',
    '2': 'ENCERRADO'
  };
  retornaPriority(priority: number | string): string {
    return ServicePetUpdateComponent.PRIORIDADE_MAP[String(priority)] ?? 'SEM PRIORIDADE';
  }

  retornaStatus(status: number | string): string {
    return ServicePetUpdateComponent.STATUS_MAP[String(status)] ?? 'SEM STATUS';
  }
}