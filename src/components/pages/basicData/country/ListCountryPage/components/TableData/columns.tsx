import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { Country } from 'src/types/basicData/country';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Country>[] = [
    {
      accessorKey: 'id',
      header: t('Country ID'),
    },
    {
      accessorKey: 'vietNamName',
      header: t('VietNamese Name'),
    },
    {
      accessorKey: 'englishName',
      header: t('English Name'),
    },
    {
      accessorKey: 'chineseName',
      header: t('Chinese Name'),
    },
    {
      accessorKey: 'timeUpdate',
      header: t('Time Update'),
    },
  ];

  return { columns };
};

export default useColumns;
