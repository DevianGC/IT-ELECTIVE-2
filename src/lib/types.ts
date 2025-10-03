export type BloodType = 
  | 'A_POSITIVE'
  | 'A_NEGATIVE'
  | 'B_POSITIVE'
  | 'B_NEGATIVE'
  | 'AB_POSITIVE'
  | 'AB_NEGATIVE'
  | 'O_POSITIVE'
  | 'O_NEGATIVE'

export type UserRole = 'ADMIN' | 'HOSPITAL_STAFF' | 'CITY_HEALTH_OFFICE'

export type RequestStatus = 'PENDING' | 'IN_PROGRESS' | 'FULFILLED' | 'CANCELLED'

export type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export interface Donor {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  address: string
  barangay: string
  bloodType: BloodType
  birthDate: Date
  lastDonation: Date | null
  isEligible: boolean
  isActive: boolean
  emailOptIn: boolean
  createdAt: Date
  updatedAt: Date
}

export interface BloodRequest {
  id: string
  bloodType: BloodType
  quantity: number
  urgency: UrgencyLevel
  description?: string
  status: RequestStatus
  requesterId: string
  hospitalId: string
  createdAt: Date
  updatedAt: Date
  fulfilledAt?: Date
}

export interface Hospital {
  id: string
  name: string
  address: string
  phone: string
  email: string
  city: string
  createdAt: Date
  updatedAt: Date
}

export interface DonorStats {
  totalDonors: number
  eligibleDonors: number
  donorsByBloodType: Record<BloodType, number>
  donorsByBarangay: Record<string, number>
}

export const BLOOD_TYPE_LABELS: Record<BloodType, string> = {
  A_POSITIVE: 'A+',
  A_NEGATIVE: 'A-',
  B_POSITIVE: 'B+',
  B_NEGATIVE: 'B-',
  AB_POSITIVE: 'AB+',
  AB_NEGATIVE: 'AB-',
  O_POSITIVE: 'O+',
  O_NEGATIVE: 'O-'
}

export const BLOOD_COMPATIBILITY: Record<BloodType, BloodType[]> = {
  A_POSITIVE: ['A_POSITIVE', 'A_NEGATIVE', 'O_POSITIVE', 'O_NEGATIVE'],
  A_NEGATIVE: ['A_NEGATIVE', 'O_NEGATIVE'],
  B_POSITIVE: ['B_POSITIVE', 'B_NEGATIVE', 'O_POSITIVE', 'O_NEGATIVE'],
  B_NEGATIVE: ['B_NEGATIVE', 'O_NEGATIVE'],
  AB_POSITIVE: ['A_POSITIVE', 'A_NEGATIVE', 'B_POSITIVE', 'B_NEGATIVE', 'AB_POSITIVE', 'AB_NEGATIVE', 'O_POSITIVE', 'O_NEGATIVE'],
  AB_NEGATIVE: ['A_NEGATIVE', 'B_NEGATIVE', 'AB_NEGATIVE', 'O_NEGATIVE'],
  O_POSITIVE: ['O_POSITIVE', 'O_NEGATIVE'],
  O_NEGATIVE: ['O_NEGATIVE']
}

export const OLONGAPO_BARANGAYS = [
  'Asinan Poblaciom',
  'Banicain',
  'Barreto',
  'East Bajac-Bajac',
  'East Tapinac',
  'Gordon Heights',
  'Kalaklan',
  'Mabayuan',
  'New Asinan',
  'New Banicain',
  'New Cabalan',
  'New Ilalim',
  'New Kababae',
  'New Kalalake',
  'Pag-Asa',
  'Santa Rita',
  'West Bajac-Bajac',
  'West Tapinac'
]