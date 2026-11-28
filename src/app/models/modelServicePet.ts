export type ServicePetPriority = number | string;
export type ServicePetStatus = number | string;

export interface ServicePet {
  id?: number | string;
  openingDate?: string;
  closingDate?: string | null;
  priority: ServicePetPriority;
  status: ServicePetStatus;
  title: string;
  comments: string;
  client: number | string;
  employee: number | string;
  nameClient?: string;
  nameEmploye?: string;
}

const SERVICE_PET_PRIORITY_MAP: Record<string, string> = {
  '0': 'BAIXA',
  '1': 'MEDIA',
  '2': 'ALTA'
};

const SERVICE_PET_STATUS_MAP: Record<string, string> = {
  '0': 'ABERTO',
  '1': 'ANDAMENTO',
  '2': 'ENCERRADO'
};

export function formatServicePetPriority(priority: ServicePetPriority): string {
  return SERVICE_PET_PRIORITY_MAP[String(priority)] ?? 'SEM PRIORIDADE';
}

export function formatServicePetStatus(status: ServicePetStatus): string {
  return SERVICE_PET_STATUS_MAP[String(status)] ?? 'SEM STATUS';
}
