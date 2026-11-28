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
