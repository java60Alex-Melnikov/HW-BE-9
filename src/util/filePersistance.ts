import { writeFileSync, readFileSync, existsSync } from 'fs';
import { Employee } from '../model/Employee.js';

const DATA_FILE = 'employees.json';

export function saveEmployeesToFile(employeesMap: Map<string, Employee>): void {
  const data = JSON.stringify(Array.from(employeesMap.entries()));
  writeFileSync(DATA_FILE, data);
}

export function loadEmployeesFromFile(): Employee[] {
  if (!existsSync(DATA_FILE)) {
    return [];
  }
  
  const data = readFileSync(DATA_FILE, 'utf-8');
  if (!data.trim()) {
    return [];
  }
  
  const entries: [string, Employee][] = JSON.parse(data);
  return entries.map(([id, employee]) => employee);
}