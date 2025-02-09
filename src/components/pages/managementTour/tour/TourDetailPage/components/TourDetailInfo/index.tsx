import { colors, Divider, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import Checkbox from 'src/components/material/Checkbox';
import Table from 'src/components/material/Table';
import ContentTabView from 'src/components/ui/ContentTabView';
import { PADDING, SPACING } from 'src/constants/grid';
import { formatMoney } from 'src/libs/utils';

import { useTourDetailContext } from '../../context/hooksContext';

const TextInfor = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => {
  return (
    <Box display='flex'>
      <Typography minWidth='100px'>{left}:</Typography>
      <Box ml='auto'>
        <Typography fontWeight={700} align='right'>
          {right}
        </Typography>
      </Box>
    </Box>
  );
};

export const TourDetailInfor = () => {
  const data = useTourDetailContext();

  return (
    <ContentTabView headertext='Thông tin tour'>
      <Box display='grid' gap={SPACING}>
        <Box display='grid' gap={0.5}>
          <TextInfor left='Tuyến' right={data.routeId} />
          <TextInfor left='Hành trình' right={data.note} />
          <TextInfor left='Tour Code' right={data.tourCode} />
        </Box>

        <Divider />

        <Box display='grid' gap={0.5}>
          <TextInfor left='Tổng số vé đoàn' right='20 (khách)' />

          <Box>
            <Checkbox label='Cho phép khách chọn ghế' checked />
          </Box>

          <TextInfor left='Ngày hết hạn bán vé' right={data.expiryDate} />
          <TextInfor left='Ghi chú' right='Note' />
        </Box>

        <Box
          border='solid 1px'
          p={1}
          borderColor={colors.grey[400]}
          borderRadius={'8px'}
          display='grid'
          gap={1}
        >
          <Box display='grid' gap={1}>
            <TextInfor left='Ngày đi' right={data.departureDate} />
            <TextInfor left='Code đi' right={data.departureCode} />
          </Box>
          <Divider />
          <Box display='grid' gap={1}>
            <TextInfor left='Ngày về' right={data.returnDate} />
            <TextInfor left='Code về' right={data.returnCode} />
          </Box>
        </Box>
      </Box>
    </ContentTabView>
  );
};

const TourDetailInformation = () => {
  const data = useTourDetailContext();

  return (
    <Box display='grid' gap={SPACING}>
      <ContentTabView headertext='Thông tin tour'>
        <Box display='grid' gap={SPACING}>
          <Box display='grid' gap={0.5}>
            <TextInfor left='Tuyến' right={data.routeId} />
            <TextInfor left='Hành trình' right={data.note} />
            <TextInfor left='Tour Code' right={data.tourCode} />
          </Box>

          <Divider />

          <Box display='grid' gap={0.5}>
            <TextInfor left='Tổng số vé đoàn' right='20 (khách)' />

            <Box>
              <Checkbox label='Cho phép khách chọn ghế' checked />
            </Box>

            <TextInfor left='Ngày hết hạn bán vé' right={data.expiryDate} />
            <TextInfor left='Ghi chú' right='Note' />
          </Box>
        </Box>
      </ContentTabView>

      <ContentTabView headertext='Phương tiện vận chuyển' padding={0}>
        <Box display='grid' gap={SPACING}>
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
              <Box display='grid' gap={1}>
                <TextInfor left='Ngày đi' right={data.departureDate} />
                <TextInfor left='Code đi' right={data.departureCode} />
              </Box>
              <Divider />
              <Box display='grid' gap={1}>
                <TextInfor left='Ngày về' right={data.returnDate} />
                <TextInfor left='Code về' right={data.returnCode} />
              </Box>
            </Box>

            <Box>
              <TextInfor
                left='Giá'
                right={
                  <Typography color='success' fontWeight='700'>
                    {formatMoney(5450000)}
                  </Typography>
                }
              />
              <TextInfor
                left='Tip'
                right={
                  <Typography color='success' fontWeight='700'>
                    {formatMoney(400000)}
                  </Typography>
                }
              />
            </Box>
          </Box>
          <Table
            muiTableBodyRowProps={undefined}
            enableRowNumbers={false}
            enableColumnActions={false}
            enableSorting={false}
            enableTopToolbar={false}
            hiddenFooter
            columns={[
              {
                id: 'totalTicket',
                header: 'Total',
                columns: [
                  {
                    accessorKey: 'totalTicket',
                    header: '',
                    size: 50,
                  },
                ],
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
      </ContentTabView>
    </Box>
  );
};

export default TourDetailInformation;
