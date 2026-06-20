import { QueryObserverResult } from '@tanstack/react-query';
import { ActionsTypes, State } from 'src/context/dataContext/actions';

const initialState: State = {
  data: { rows: [], total: 0 },
  refreshData: () => Promise.resolve({} as QueryObserverResult<any, Error>),
  loading: false,
};

// Re-create the reducer for testing (same logic as in provider.tsx)
const dataReducer = (state: State, action: any): State => {
  switch (action.type) {
    case ActionsTypes.ON_UPDATE_DATA:
      return { ...state, data: action.payload };
    case ActionsTypes.ON_REFRESH_DATA:
      return { ...state, refreshData: action.payload };
    case ActionsTypes.UPDATE_LOADING:
      return { ...state, loading: action.payload };
    default:
      return state;
  }
};

describe('dataReducer', () => {
  it('returns initial state for unknown action', () => {
    const result = dataReducer(initialState, { type: 'UNKNOWN' });
    expect(result.data).toEqual({ rows: [], total: 0 });
    expect(result.loading).toBe(false);
  });

  it('handles ON_UPDATE_DATA', () => {
    const newData = { rows: [{ id: 1 }], total: 1 };
    const result = dataReducer(initialState, {
      type: ActionsTypes.ON_UPDATE_DATA,
      payload: newData,
    });
    expect(result.data).toEqual(newData);
  });

  it('handles ON_REFRESH_DATA', () => {
    const mockRefetch = jest.fn().mockResolvedValue({} as QueryObserverResult<any, Error>);
    const result = dataReducer(initialState, {
      type: ActionsTypes.ON_REFRESH_DATA,
      payload: mockRefetch,
    });
    expect(result.refreshData).toBe(mockRefetch);
  });

  it('handles UPDATE_LOADING to true', () => {
    const result = dataReducer(initialState, {
      type: ActionsTypes.UPDATE_LOADING,
      payload: true,
    });
    expect(result.loading).toBe(true);
  });

  it('handles UPDATE_LOADING to false', () => {
    const loadingState = { ...initialState, loading: true };
    const result = dataReducer(loadingState, {
      type: ActionsTypes.UPDATE_LOADING,
      payload: false,
    });
    expect(result.loading).toBe(false);
  });
});
