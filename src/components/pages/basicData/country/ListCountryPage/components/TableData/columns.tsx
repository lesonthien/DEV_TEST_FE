import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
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
      Cell: ({ renderedCellValue }) => {
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
  ];

  return { columns };
};

export default useColumns;
