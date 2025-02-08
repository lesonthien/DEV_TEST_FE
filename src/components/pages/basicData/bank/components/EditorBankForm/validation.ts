import {} from 'src/commons/validation';
import * as yup from 'yup';

export const validation = yup.object({
  name: yup.string().required('Please enter Bank Name'),
});
