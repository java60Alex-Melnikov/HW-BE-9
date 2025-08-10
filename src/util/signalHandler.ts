import { Server } from 'http';
import { saveEmployeesToFile } from './filePersistance.ts';
import { Employee } from '../model/Employee.ts';

export function setupSignalHandlers(server: Server, employeesMap: Map<string, Employee>): void {
  const shutdown = (): void => {
    console.log('Saving data');
    saveEmployeesToFile(employeesMap);
    server.close(() => {
      console.log('Server closed');
      process.exit(0);
    });
  };
  
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}