import {} from 'src/commons/validation';
import * as yup from 'yup';

export const validation = yup.object({
  vietNamName: yup.string().required('Please enter Viet nam name'),

  // phoneNumber: phoneNumberSchema,

  // factNo: yup.string().required('Please enter Company'),
  // role: yup.string().required('Please enter Role'),
});
