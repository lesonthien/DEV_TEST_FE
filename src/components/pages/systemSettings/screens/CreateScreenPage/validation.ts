import {
  confirmPasswordSchema,
  emailSchema,
  passwordSchema,
  phoneNumberSchema,
} from 'src/commons/validation';
import * as yup from 'yup';

export const validation = yup.object({
  lastName: yup.string().required('Please enter Last Name'),
  firstName: yup.string().required('Please enter First Name'),
  username: yup.string().required('Please enter Username'),
  password: passwordSchema,
  confirmPassword: confirmPasswordSchema,
  email: emailSchema,
  // phoneNumber: phoneNumberSchema,

  // factNo: yup.string().required('Please enter Company'),
  // role: yup.string().required('Please enter Role'),
});
