export type ResourceStatus = 'OPERATIONAL' | 'IN_MAINTENANCE' | 'DISPOSED';

export type Category = 'IT' | 'VEHICLE' | 'DEVICE' | 'TOOLING' | 'TECHNICAL';

export interface Organization {
  id: string;
  name: string;
  code?: string;
}

export interface Agency {
  id: string;
  name: string;
  code?: string;
  active?: boolean;
}

export interface Assignment {
  id: string;
  assigneeType: 'USER' | 'AGENCY' | 'ORGANIZATION';
  assigneeId: string;
  assigneeName?: string;
  assignedAt: string;
  releasedAt?: string;
  assignedBy?: string;
  details?: string;
}

export interface MaintenanceRecord {
  id: string;
  maintenanceType: 'PREVENTIVE' | 'CURATIVE';
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  technician?: string;
  cost?: number;
  createdAt: string;
  completedAt?: string;
}

export interface GpsPosition {
  id: string;
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface NetworkInterface {
  id: string;
  interfaceName: string;
  ipAddress?: string;
  macAddress?: string;
  networkType: 'ETHERNET' | 'WIFI' | 'CELLULAR' | 'OTHER';
  isPrimary: boolean;
  registeredAt: string;
}

export interface Resource {
  id: string;
  tenantId?: string;
  organizationId: string;
  agencyId: string;
  resourceCode: string;
  name: string;
  category: Category | string;
  type: string;
  serialNumber: string;
  status: ResourceStatus;
  latitude?: number;
  longitude?: number;
  ipAddress?: string;
  macAddress?: string;
  acquisitionDate?: string;
  model?: string;
  manufacturer?: string;
  specifications?: string;
  createdAt?: string;
  updatedAt?: string;
}
