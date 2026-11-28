export interface Employee {
  id?: number | string;
  name: string;
  cpf: string;
  email: string;
  password: string;
  profile: string[];
  criationDate?: string;
}
