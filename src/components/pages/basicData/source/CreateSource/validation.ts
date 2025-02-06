import {} from 'src/commons/validation';
import * as yup from 'yup';

export const validation = yup.object({
  deptName: yup.string().required('Please enter Dept Name'),

  // phoneNumber: phoneNumberSchema,

  // factNo: yup.string().required('Please enter Company'),
  // role: yup.string().required('Please enter Role'),
});
