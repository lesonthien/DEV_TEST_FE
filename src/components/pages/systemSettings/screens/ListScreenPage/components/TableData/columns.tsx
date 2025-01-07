import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { ScreenRecord } from 'src/types/systemSettings/screen';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<ScreenRecord>[] = [
    {
      accessorKey: 'id',
      header: t('Screen .No'),
    },
    {
      accessorKey: 'objName',
      header: t('Screen Name'),
    },
    {
      accessorKey: 'winNo',
      header: t('Win .No'),
    },
    {
      accessorKey: 'anceObj',
      header: t('Ance Obj'),
    },
    {
      accessorKey: 'userNm',
      header: t('User Name'),
    },
    {
      accessorKey: 'email',
      header: t('Email'),
    },
    {
      accessorKey: 'imgPath',
      header: t('Img Path'),
    },
  ];

  return { columns };
};

export default useColumns;
