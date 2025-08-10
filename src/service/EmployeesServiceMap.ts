import { Employee } from "../model/Employee.ts";
import EmployeesService from "./EmployeesService.ts";
import { loadEmployeesFromFile } from "../util/filePersistance.ts";

export class EmployeeAlreadyExistsError extends Error {
    constructor(id: string) {
        super(`employee with id ${id} already exists`);
        Object.setPrototypeOf(this, EmployeeAlreadyExistsError.prototype);
    }
}
export class EmployeeNotFoundError extends Error {
    constructor(id: string) {
        super(`employee with id ${id} not found`);
        Object.setPrototypeOf(this, EmployeeNotFoundError.prototype);
    }
}
class EmployeesServiceMap implements EmployeesService {
    private _employees: Map<string, Employee>;
    constructor() {
        this._employees = new Map();
        loadEmployeesFromFile().forEach(employee => {
            this._employees.set(employee.id!, employee);
        });
        console.log(`Loaded ${this._employees.size} employees from file`);
    }

    getEmployeesMap(): Map<string, Employee> {
        return this._employees;
    }

    addEmployee(empl: Employee): Employee {
        const id = empl.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
        empl.id = id;
        if (this._employees.has(id)) {
            throw new EmployeeAlreadyExistsError(id);
        } 
        this._employees.set(id, empl);
        return empl;
    }
    getAll(department?: string): Employee[] {
        const employees = Array.from(this._employees.values());
        if (!department) {
            return employees;
        }
        return employees.filter(emp => emp.department === department);
    }
    updateEmployee(id: string, empl: Partial<Employee>): Employee {
        const employee = this.getEmployee(id);
        Object.assign(employee, empl);
        return employee;
    }
    deleteEmployee(id: string): Employee {
        const employee = this.getEmployee(id);
        this._employees.delete(id);
        return employee;
    }

    private getEmployee(id: string): Employee {
        const employee = this._employees.get(id);
        if (!employee) {
            throw new EmployeeNotFoundError(id);
        }
        return employee;
    }
}

const service = new EmployeesServiceMap();
export default service;