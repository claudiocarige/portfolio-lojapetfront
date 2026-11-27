import { inject, Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Employee } from '../models/modelEmployee';
import { INITIAL_EMPLOYEES } from '../data/employeesData';
import { STORAGE } from './storage.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeesService {

  private readonly storage = inject(STORAGE);
  private readonly STORAGE_KEY = 'lojaservicepet_employees';

  constructor() {
    this.ensureInitialData();
  }

  private ensureInitialData(): void {
    if (!this.storage.getItem(this.STORAGE_KEY)) {
      this.storage.setJson(this.STORAGE_KEY, INITIAL_EMPLOYEES);
    }
  }

  private getStoredEmployees(): Employee[] {
    return this.storage.getJson<Employee[]>(this.STORAGE_KEY, [...INITIAL_EMPLOYEES]);
  }

  private saveEmployees(employees: Employee[]): void {
    this.storage.setJson(this.STORAGE_KEY, employees);
  }

  findAll(): Observable<Employee[]> {
    return of(this.getStoredEmployees()).pipe(delay(150));
  }

  findById(id: number | string): Observable<Employee> {
    const employee = this.getStoredEmployees().find(e => String(e.id) === String(id));
    if (employee) {
      return of({ ...employee }).pipe(delay(150));
    }
    return throwError(() => ({ error: { message: 'Funcionário não encontrado!' } }));
  }

  create(employee: Employee): Observable<Employee> {
    const employees = this.getStoredEmployees();
    const newId = employees.length > 0 ? Math.max(...employees.map(e => Number(e.id) || 0)) + 1 : 1;
    const newEmployee: Employee = {
      ...employee,
      id: newId,
      criationDate: new Date().toLocaleDateString('pt-BR')
    };
    employees.push(newEmployee);
    this.saveEmployees(employees);
    return of(newEmployee).pipe(delay(150));
  }

  update(employee: Employee): Observable<Employee> {
    const employees = this.getStoredEmployees();
    const index = employees.findIndex(e => String(e.id) === String(employee.id));
    if (index !== -1) {
      employees[index] = { ...employee };
      this.saveEmployees(employees);
      return of(employees[index]).pipe(delay(150));
    }
    return throwError(() => ({ error: { message: 'Funcionário não encontrado para atualização!' } }));
  }

  delete(id: number | string): Observable<Employee> {
    const employees = this.getStoredEmployees();
    const index = employees.findIndex(e => String(e.id) === String(id));
    if (index !== -1) {
      const deleted = employees.splice(index, 1)[0];
      this.saveEmployees(employees);
      return of(deleted).pipe(delay(150));
    }
    return throwError(() => ({ error: { message: 'Funcionário não encontrado para exclusão!' } }));
  }

}
