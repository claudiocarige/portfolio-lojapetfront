import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { Router, RouterModule } from '@angular/router';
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
  selector: 'app-service-pet-create',
  imports: [
    RouterModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './service-pet-create.component.html',
  styleUrl: './service-pet-create.component.css'
})
export class ServicePetCreateComponent implements OnInit {

  clientList: Client[] = [];
  employeeList: Employee[] = [];

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly clientService = inject(ClientsService);
  private readonly employeeService = inject(EmployeesService);
  private readonly servicePetService = inject(ServicePetService);
  private readonly route = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  readonly servicePetForm = this.fb.group({
    priority: ['', [Validators.required]],
    status: ['', [Validators.required]],
    title: ['', [Validators.required, Validators.minLength(6)]],
    client: this.fb.control<number | string>('', [Validators.required]),
    employee: this.fb.control<number | string>('', [Validators.required]),
    comments: ['', [Validators.required, Validators.minLength(20)]]
  });

  ngOnInit(): void {
    this.loadInitialData();
  }

  loadInitialData(): void {
    forkJoin({
      clients: this.clientService.findAll(),
      employees: this.employeeService.findAll()
    })
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe({
      next: ({ clients, employees }) => {
        this.clientList = clients;
        this.employeeList = employees;
      },
      error: (ex: ApiError) => {
        this.toast.error(ex.error?.message || 'Erro ao carregar lista de clientes e funcionários!');
      }
    });
  }

  create(): void {
    if (this.servicePetForm.invalid) {
      return;
    }

    const newServicePet: ServicePet = this.servicePetForm.getRawValue();

    this.servicePetService.create(newServicePet)
      .subscribe({
        next: () => {
          this.toast.success('Serviço cadastrado com sucesso!');
          this.route.navigate(['/services']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao cadastrar serviço!';
          this.toast.error(msg);
        }
      });
  }
}
