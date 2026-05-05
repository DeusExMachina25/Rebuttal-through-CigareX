import {
  BarChart3,
  Building2,
  CreditCard,
  Database,
  FileCheck2,
  History,
  Smartphone,
  Bell,
  PackageCheck,
  Truck,
  Users
} from 'lucide-react';

export const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'onboarding', label: 'Onboarding', icon: Building2 },
  { id: 'pickups', label: 'Pickups', icon: Truck },
  { id: 'passports', label: 'Passports', icon: PackageCheck },
  { id: 'reports', label: 'BRSR / ESG', icon: FileCheck2 },
  { id: 'billing', label: 'Invoices', icon: CreditCard },
  { id: 'users', label: 'Users & support', icon: Users },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'audit', label: 'Audit log', icon: History },
  { id: 'field', label: 'Field app', icon: Smartphone },
  { id: 'data', label: 'Data model', icon: Database }
];
