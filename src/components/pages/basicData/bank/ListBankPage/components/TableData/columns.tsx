import { useState } from 'react';
import { Checkbox, Typography, Button, Box } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
import { Bank } from 'src/types/basicData/bank';
import CheckinPermission from 'src/components/CheckinPermission';
import { ActionEnum } from 'src/types/user';
import { Routes } from 'src/constants/route';
import { useCallback } from 'react';
import { useRouter } from 'next/router';
import { useSnackbar } from 'notistack';
import useDeleteBank from 'src/services/basicData/bank/deleteBank';
import { values } from 'lodash';

const useColumns = () => {
  
  const { t } = useTranslation();
  const [editRowId, setEditRowId] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    setEditRowId(id);
  };

  const handleSave = (id: string) => {
    console.log(`Saving row ${id}...`); // Ở đây bạn có thể gọi API lưu dữ liệu
    setEditRowId(null);
  };

  const handleCancel = () => {
    setEditRowId(null);
  };

  const columns: MRT_ColumnDef<Bank>[] = [
    {
      accessorKey: 'factNo',
      header: t('factNo'),
    },
    {
      accessorKey: 'id',
      header: t('Account number'),
      muiTableBodyCellProps: { sx: { width: "50px" } },
      muiTableHeadCellProps: { sx: { width: "50px" } },
    },
    {
      accessorKey: 'name',
      header: t('Bank Name'),
      muiTableBodyCellProps: { sx: { width: "400px" } },
      muiTableHeadCellProps: { sx: { width: "400px" } },
    },
    {
      accessorKey: 'use',
      header: t('Use'),
      Cell: ({ row }) => (
        <Checkbox checked={row.original.use === '1'} disabled />
      ),
      muiTableBodyCellProps: { sx: { width: "30px" } },
      muiTableHeadCellProps: { sx: { width: "30px" } },
     
    },
    {
      accessorKey: 'dateStop',
      header: t('Date Stop'),
      Cell: ({ renderedCellValue }) => {
        if (!renderedCellValue) return ""; // Nếu giá trị null hoặc undefined, trả về chuỗi rỗng
        if (!renderedCellValue || isNaN(Number(renderedCellValue))) return "N/A";
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
    {
      header: t('Actions'),
      enableHiding: true, // Ẩn cột theo mặc định
      Cell: ({ row }) => {
        const router = useRouter();
        const { mutateAsync, status } = useDeleteBank();
        const { enqueueSnackbar } = useSnackbar();
        const isEditing = editRowId === row.original.id;
        const handleDelete = useCallback(
          () => {
            mutateAsync({
              factNo: values.,
               id: values.id,
             
            })
              .then((res) => {
                enqueueSnackbar('Delete success!', { variant: 'success' });
              })
              .catch((error) => {
                console.log('Error response:', error.response);                
                enqueueSnackbar('Delete failed!', {
                  variant: 'error',
                });
              });
          },
          [enqueueSnackbar, mutateAsync],
        );
        return (
          <Box display="flex" gap={1}>
            <CheckinPermission actions={[ActionEnum.UPDATE]}>
             
              {isEditing ? (
                <>
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    onClick={() => handleSave(row.original.id)}
                  >
                    Save
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    size="small"
                    onClick={handleCancel}
                  >
                    Cancel
                  </Button>
                </>
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  onClick={() => handleEdit(row.original.id)}
                >
                  Edit
                </Button>
              )}
            </CheckinPermission>

            {!isEditing && (
              <CheckinPermission actions={[ActionEnum.DELETE]}>
            
                <Button
                  variant="contained"
                  color="error"
                  size="small"
                  onClick={methods.handleDelete(handleDelete)}
                >
                  Delete
                </Button>
              </CheckinPermission>
            )}

          </Box>
        ); 
         
            
         
      },
      muiTableBodyCellProps: { sx: { width: "150px" } },
      muiTableHeadCellProps: { sx: { width: "150px" } },
      
    },
  ];

  return { columns };
};

export default useColumns;
