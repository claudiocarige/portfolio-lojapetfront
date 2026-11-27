import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from 'src/app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { Client } from 'src/app/models/modelClient';
import { Employee } from 'src/app/models/modelEmployee';
import { ServicePet } from 'src/app/models/moodelServicePet';
import { ClientsService } from 'src/app/services/clients.service';
import { EmployeesService } from 'src/app/services/employees.service';
import { ServicePetService } from 'src/app/services/service-pet.service';
import { ToastService } from 'src/app/services/toast.service';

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

  readonly priority = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly status = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly title = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] });
  readonly clientValida = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly employeeValida = new FormControl('', { nonNullable: true, validators: [Validators.required] });
  readonly descri = new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] });

  private readonly clientService = inject(ClientsService);
  private readonly employeeService = inject(EmployeesService);
  private readonly servicePetService = inject(ServicePetService);
  private readonly route = inject(Router);
  private readonly actvateRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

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
        this.priority.setValue(String(servicePet.priority));
        this.status.setValue(String(servicePet.status));
        this.title.setValue(servicePet.title);
        this.clientValida.setValue(String(servicePet.client));
        this.employeeValida.setValue(String(servicePet.employee));
        this.descri.setValue(servicePet.comments);
      },
      error: (ex: ApiError) => {
        console.error('Erro ao carregar dados do serviço:', ex);
        this.toast.error('Erro ao carregar dados do serviço!');
      }
    });
  }

  update(): void {
    if (!this.validaForm()) {
      return;
    }

    const updatedServicePet: ServicePet = {
      ...this.servicePet,
      title: this.title.value,
      status: this.status.value,
      priority: this.priority.value,
      client: this.clientValida.value,
      employee: this.employeeValida.value,
      comments: this.descri.value
    };

    this.servicePetService.update(updatedServicePet)
      .subscribe({
        next: () => {
          this.toast.success('Serviço atualizado com sucesso!');
          this.route.navigate(['/services']);
        },
        error: (ex: ApiError) => {
          console.error('Erro ao atualizar serviço:', ex);
          const msg = ex.error?.message || 'Erro ao atualizar serviço!';
          this.toast.error(msg);
        }
      });
  }

validaForm(): boolean{
  return this.priority.valid && 
         this.status.valid && 
         this.title.valid && 
         this.clientValida.valid &&
         this.employeeValida.valid && 
         this.descri.valid;               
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