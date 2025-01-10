import { confirmPasswordSchema, emailSchema, passwordSchema } from 'src/commons/validation';
import * as yup from 'yup';

export const validation = yup.object({
  obj: yup.object().required('Please select Object Name'),
});
