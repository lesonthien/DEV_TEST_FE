import { Branch, Company } from 'src/types/systemSettings/company';
import { Role } from 'src/types/systemSettings/role';

export type CreateUserFormRequest = {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  confirmPassword: string;
  fact: Company;
  email: string;
  role: Role;
  phoneNumber: string;
  branch?: Branch;
};
