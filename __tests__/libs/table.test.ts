import { getRowClassNameTableOrder } from 'src/libs/table';
import { OrderStatus } from 'src/types/order';

describe('getRowClassNameTableOrder', () => {
  it('returns row-error for NOT_PAYMENTED status', () => {
    expect(getRowClassNameTableOrder(OrderStatus.NOT_PAYMENTED)).toBe('row-error');
  });

  it('returns row-refund-not-success for REFUND_NOT_SUCCESS status', () => {
    expect(getRowClassNameTableOrder(OrderStatus.REFUND_NOT_SUCCESS)).toBe(
      'row-refund-not-success',
    );
  });

  it('returns empty string for PAYMENTED status', () => {
    expect(getRowClassNameTableOrder(OrderStatus.PAYMENTED)).toBe('');
  });

  it('returns empty string for PENDING status', () => {
    expect(getRowClassNameTableOrder(OrderStatus.PENDING)).toBe('');
  });
});
