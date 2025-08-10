import express, { Request, Response } from 'express';
import morgan from 'morgan';
import 'dotenv/config';
import service from '../service/EmployeesServiceMap.ts';
import { validation } from '../middleware/validation.ts';
import errorHandler from '../middleware/errorHandler.ts';
import { EmployeeSchema, PartialEmployeeSchema } from '../middleware/schemas.ts';
import { setupSignalHandlers } from '../util/signalHandler.ts';

const app = express();
const { PORT, MORGAN_FORMAT, SKIP_CODE_THRESHOLD } = process.env;
const port = PORT || 3500;
const morganFormat = MORGAN_FORMAT ?? 'tiny';
const skipThreshold = SKIP_CODE_THRESHOLD ?? 400;

app.use(express.json());
app.use(morgan(morganFormat, {
  skip: (_req, res) => res.statusCode < +skipThreshold
}));

app.get("/employees", (req: Request, res: Response) => {
  res.json(service.getAll(req.query.department as string));
});

app.post("/employees", validation(EmployeeSchema), (req: Request, res: Response) => {
  res.json(service.addEmployee(req.body));
});

app.delete("/employees/:id", (req: Request, res: Response) => {
  res.json(service.deleteEmployee(req.params.id));
});

app.patch("/employees/:id", validation(PartialEmployeeSchema), (req: Request, res: Response) => {
  res.json(service.updateEmployee(req.params.id, req.body));
});

app.use(errorHandler);

const server = app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

setupSignalHandlers(server, (service as any).getEmployeesMap());