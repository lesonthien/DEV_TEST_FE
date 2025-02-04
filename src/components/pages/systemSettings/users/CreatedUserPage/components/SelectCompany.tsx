import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import CheckinPermission from 'src/components/CheckinPermission';
import { AutoCompleteBranchCompanyField } from 'src/components/ui/AutoCompleteBranchCompany';
import { AutoCompleteCompanyField } from 'src/components/ui/AutoCompleteCompany';
import { Company } from 'src/types/systemSettings/company';
import { ActionEnum } from 'src/types/user';

import { CreateUserFormRequest } from '../types';

export default function SelectCompany() {
  const form = useFormContext<CreateUserFormRequest>();
  const [fact, setFact] = useState<Company | null>(form.getValues('fact'));

  return (
    <>
      <CheckinPermission actions={[ActionEnum.CREATE, ActionEnum.UPDATE]}>
        <AutoCompleteCompanyField
          name='fact'
          onChange={(_e, value) => {
            setFact(value as Company);
            form.setValue('branch', undefined);
          }}
        />
      </CheckinPermission>

      <AutoCompleteBranchCompanyField name='branch' factNo={fact?.factCode} />
    </>
  );
}
