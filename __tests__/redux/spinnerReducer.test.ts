import { spinnerReducer } from 'src/redux/spinner/spinnerReducer';
import { HIDE_SPINNER, SHOW_SPINNER, SpinnerState } from 'src/redux/spinner/spinnerType';

const initialState: SpinnerState = {
  show: false,
  showCount: 0,
  message: '',
};

describe('spinnerReducer', () => {
  it('returns initial state for unknown action', () => {
    const result = spinnerReducer(initialState, { type: 'UNKNOWN' } as any);
    expect(result).toEqual(initialState);
  });

  describe('SHOW_SPINNER', () => {
    it('sets show to true and increments showCount', () => {
      const action = { type: SHOW_SPINNER as typeof SHOW_SPINNER };
      const result = spinnerReducer(initialState, action);
      expect(result.show).toBe(true);
      expect(result.showCount).toBe(1);
    });

    it('increments showCount on multiple shows', () => {
      const stateAfterOne: SpinnerState = { show: true, showCount: 1, message: '' };
      const action = { type: SHOW_SPINNER as typeof SHOW_SPINNER };
      const result = spinnerReducer(stateAfterOne, action);
      expect(result.showCount).toBe(2);
    });

    it('stores message when provided', () => {
      const action = { type: SHOW_SPINNER as typeof SHOW_SPINNER, message: 'Loading...' };
      const result = spinnerReducer(initialState, action);
      expect(result.message).toBe('Loading...');
    });
  });

  describe('HIDE_SPINNER', () => {
    it('sets show to false and decrements showCount', () => {
      const shownState: SpinnerState = { show: true, showCount: 2, message: '' };
      const action = { type: HIDE_SPINNER as typeof HIDE_SPINNER };
      const result = spinnerReducer(shownState, action);
      expect(result.show).toBe(false);
      expect(result.showCount).toBe(1);
    });

    it('does not decrement showCount below 0', () => {
      const action = { type: HIDE_SPINNER as typeof HIDE_SPINNER };
      const result = spinnerReducer(initialState, action);
      expect(result.showCount).toBe(0);
    });
  });
});
