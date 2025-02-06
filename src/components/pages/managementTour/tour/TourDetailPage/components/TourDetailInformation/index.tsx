import { colors, Divider, Paper, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Checkbox from 'src/components/material/Checkbox';
import Table from 'src/components/material/Table';
import { PADDING, SPACING } from 'src/constants/grid';
import { formatMoney } from 'src/libs/utils';

const TextInfor = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => {
  return (
    <Box display='flex'>
      <Typography flex={1}>{left}:</Typography>
      <Typography fontWeight={700}>{right}</Typography>
    </Box>
  );
};

const TourDetailInformation = () => {
  return (
    <Box display='grid' gap={SPACING}>
      <Box component={Paper}>
        <Box
          padding={PADDING}
          sx={{ backgroundColor: 'primary.main', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}
        >
          <Typography textAlign='center' color='white'>
            Thông tin tour
          </Typography>
        </Box>

        <Box padding={PADDING} display='grid' gap={SPACING}>
          <Box display='grid' gap={0.5}>
            <TextInfor left='Tuyến' right='6N Tây Bắc' />
            <TextInfor left='Hành trình' right='6N Tây Bắc' />
            <TextInfor left='Tour Code' right='10N-6TBDF-100-56' />
          </Box>

          <Divider />

          <Box display='grid' gap={0.5}>
            <TextInfor left='Tổng số vé đoàn' right='20 (khách)' />

            <Box>
              <Checkbox label='Cho phép khách chọn ghế' checked />
            </Box>

            <TextInfor left='Ngày hết hạn bán vé' right='12/03/2025' />
            <TextInfor left='Ghi chú' right='Note' />
          </Box>
        </Box>
      </Box>

      <Box component={Paper}>
        <Box
          padding={PADDING}
          sx={{ backgroundColor: 'primary.main', borderTopLeftRadius: 8, borderTopRightRadius: 8 }}
        >
          <Typography textAlign='center' color='white'>
            Phương tiện vận chuyển
          </Typography>
        </Box>

        <Box padding={PADDING} display='grid' gap={SPACING}>
          <Box display='flex'>
            <Box flex={1}>
              <Checkbox label='Xe' checked />
            </Box>
            <Box flex={1}>
              <Checkbox label='Máy bay' checked={false} />
            </Box>
            <Box flex={1}>
              <Checkbox label='Tàu hỏa' checked={false} />
            </Box>
          </Box>

          <Box
            border='solid 1px'
            p={1}
            borderColor={colors.grey[400]}
            borderRadius={'8px'}
            display='grid'
            gap={1}
          >
            <Box>
              <TextInfor left='Ngày đi' right='20/2/2025' />
              <TextInfor left='Code đi' right='895AA' />
            </Box>
            <Divider />
            <Box>
              <TextInfor left='Ngày về' right='20/2/2025' />
              <TextInfor left='Code về' right='895BB' />
            </Box>
          </Box>

          <Box>
            <TextInfor left='Giá' right={formatMoney(5450000)} />
            <TextInfor left='Tip' right={formatMoney(200000)} />
          </Box>

          <Table
            enableRowNumbers={false}
            enableColumnActions={false}
            enableSorting={false}
            enableTopToolbar={false}
            hiddenFooter
            columns={[
              {
                id: 'totalTicket',
                header: 'Total',
                columns: [{ accessorKey: 'totalTicket', header: '', size: 50 }],
              },
              {
                columns: [
                  {
                    accessorKey: 'groupTicketSell',
                    header: 'Group',
                    size: 50,
                  },
                  {
                    accessorKey: 'singleTicketSell',
                    header: 'Single',
                    size: 50,
                  },
                ],
                header: 'Đã bán',
                id: 'selled',
              },
              {
                columns: [
                  {
                    accessorKey: 'groupTicketBook',
                    size: 50,
                    header: 'Group',
                  },
                  {
                    accessorKey: 'singleTicketBook',
                    size: 50,
                    header: 'Single',
                  },
                ],
                header: 'Đặt chỗ',
                id: 'book',
              },
              {
                id: 'askTour',
                header: 'Hỏi tour',
                columns: [{ accessorKey: 'askTourTotal', header: '', size: 50 }],
              },
              {
                id: 'non',
                header: 'Trống',
                columns: [{ accessorKey: 'nonTotal', header: '', size: 50 }],
              },
            ]}
            data={[
              {
                totalTicket: 54,
                askTourTotal: 12,
                groupTicketSell: 1,
                singleTicketSell: 2,
                groupTicketBook: 1,
                singleTicketBook: 2,
                nonTotal: 12,
              },
            ]}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default TourDetailInformation;
