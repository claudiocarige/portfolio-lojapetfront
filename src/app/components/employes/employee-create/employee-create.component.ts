import { Component, inject } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { Router, RouterModule } from '@angular/router';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Employee } from '@app/models/modelEmployee';
import { EmployeesService } from '@app/services/employees.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-employee-create',
  imports: [RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './employee-create.component.html',
  styleUrl: './employee-create.component.css'
})
export class EmployeeCreateComponent {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(EmployeesService);
  private readonly route = inject(Router);
  private readonly toast = inject(ToastService);

  readonly employeeForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    profile: this.fb.control<string[]>(['TECNICO'])
  });

  create(): void {
    if (this.employeeForm.invalid) {
      return;
    }

    const newEmployee: Employee = this.employeeForm.getRawValue();

    this.service.create(newEmployee).subscribe({
      next: () => {
        this.toast.success('Funcionário cadastrado com sucesso!');
        this.route.navigate(['/employees']);
      },
      error: (ex: ApiError) => {
        const msg = ex.error?.message || 'Erro ao cadastrar funcionário!';
        this.toast.error(msg);
      }
    });
  }

  addPerfil(profile: any): void {
    const currentProfiles = this.employeeForm.controls.profile.value;
    if (currentProfiles.includes(profile)) {
      this.employeeForm.controls.profile.setValue(currentProfiles.filter(p => p !== profile));
    } else {
      this.employeeForm.controls.profile.setValue([...currentProfiles, profile]);
    }
  }
}
