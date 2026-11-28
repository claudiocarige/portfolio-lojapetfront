import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Employee } from '@app/models/modelEmployee';
import { EmployeesService } from '@app/services/employees.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-employee-update',
  imports: [RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './employee-update.component.html',
  styleUrl: './employee-update.component.css'
})
export class EmployeeUpdateComponent implements OnInit {

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly service = inject(EmployeesService);
  private readonly route = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  private employeeId: number | string = '';
  private criationDate?: string;

  readonly employeeForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    cpf: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    profile: this.fb.control<string[]>([])
  });

  ngOnInit(): void {
    this.employeeId = this.activeRoute.snapshot.paramMap.get('id') ?? '';
    this.findById();
  }

  findById(): void {
    this.service.findById(this.employeeId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          this.criationDate = resposta.criationDate;
          this.employeeForm.patchValue({
            name: resposta.name || '',
            cpf: resposta.cpf || '',
            email: resposta.email || '',
            password: resposta.password || '',
            profile: [...(resposta.profile || ['TECNICO'])]
          });
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao carregar dados do funcionário!');
        }
      });
  }

  update(): void {
    if (this.employeeForm.invalid) {
      return;
    }

    const updatedEmployee: Employee = {
      id: this.employeeId,
      criationDate: this.criationDate,
      ...this.employeeForm.getRawValue()
    };

    this.service.update(updatedEmployee)
      .subscribe({
        next: () => {
          this.toast.success('Funcionário atualizado com sucesso!');
          this.route.navigate(['/employees']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao atualizar funcionário!';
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
