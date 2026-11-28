import { Component, OnInit, inject, DestroyRef } from '@angular/core';
import { ApiError } from '@app/models/api-error';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { Employee } from '@app/models/modelEmployee';
import { EmployeesService } from '@app/services/employees.service';
import { ToastService } from '@app/services/toast.service';

@Component({
  selector: 'app-employee-delete',
  imports: [RouterModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, ReactiveFormsModule],
  templateUrl: './employee-delete.component.html',
  styleUrl: './employee-delete.component.css'
})
export class EmployeeDeleteComponent implements OnInit {

  private readonly service = inject(EmployeesService);
  private readonly route = inject(Router);
  private readonly activeRoute = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly toast = inject(ToastService);

  employee: Employee = {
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
    this.employee.id = this.activeRoute.snapshot.paramMap.get('id') ?? '';
    this.findById();
  }

  findById() {
    this.service.findById(this.employee.id ?? '')
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (resposta) => {
          resposta.profile = [];
          this.employee = resposta;
        },
        error: (ex: ApiError) => {
          this.toast.error(ex.error?.message || 'Erro ao carregar dados do funcionário!');
        }
      });
  }

  delete(): void {
    this.service.delete(this.employee.id ?? '')
      .subscribe({
        next: () => {
          this.toast.success('Funcionário excluído com sucesso!');
          this.route.navigate(['/employees']);
        },
        error: (ex: ApiError) => {
          const msg = ex.error?.message || 'Erro ao deletar funcionário!';
          this.toast.error(msg);
        }
      });
  }

  validation(): boolean {
    return this.employee.name.length > 0 && this.employee.name === this.checkControl.value;
  }
}
