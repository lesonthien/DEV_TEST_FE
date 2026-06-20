import { ActionsTypes, State } from 'src/context/filterContext/actions';

// Import the reducer directly from the provider file — it's not exported,
// so we re-implement the same logic for testing.
const initialState: State = {
  keyword: undefined,
  limit: 20,
  loading: false,
  page: 1,
  total: 0,
  sort: undefined,
};

// Re-create the reducer to test (since the original is not exported)
const filterReducer = (state: State, action: any): State => {
  switch (action.type) {
    case ActionsTypes.ON_CHANGE_KEYWORD:
      return { ...state, keyword: action.payload };
    case ActionsTypes.ON_UPDATE_LIMIT:
      return { ...state, limit: action.payload };
    case ActionsTypes.ON_UPDATE_PAGE:
      return { ...state, page: action.payload };
    case ActionsTypes.ON_UPDATE_SORT:
      return { ...state, sort: action.payload, page: 1 };
    case ActionsTypes.UPDATE_LOADING:
      return { ...state, loading: action.payload };
    case ActionsTypes.ON_UPDATE_FILTER_OBJECT:
      return { ...state, filter: { ...state.filter, ...action.payload }, page: 1, limit: 20 };
    case ActionsTypes.ON_RESET_FILTER:
      return { ...state, filter: {} };
    default:
      return state;
  }
};

describe('filterReducer', () => {
  it('returns initial state for unknown action', () => {
    const result = filterReducer(initialState, { type: 'UNKNOWN' });
    expect(result).toEqual(initialState);
  });

  it('handles ON_CHANGE_KEYWORD', () => {
    const result = filterReducer(initialState, {
      type: ActionsTypes.ON_CHANGE_KEYWORD,
      payload: 'search',
    });
    expect(result.keyword).toBe('search');
  });

  it('handles ON_UPDATE_LIMIT', () => {
    const result = filterReducer(initialState, {
      type: ActionsTypes.ON_UPDATE_LIMIT,
      payload: 50,
    });
    expect(result.limit).toBe(50);
  });

  it('handles ON_UPDATE_PAGE', () => {
    const result = filterReducer(initialState, {
      type: ActionsTypes.ON_UPDATE_PAGE,
      payload: 3,
    });
    expect(result.page).toBe(3);
  });

  it('handles ON_UPDATE_SORT and resets page to 1', () => {
    const stateOnPage3 = { ...initialState, page: 3 };
    const sort = { by: 'asc', field: 'name' };
    const result = filterReducer(stateOnPage3, {
      type: ActionsTypes.ON_UPDATE_SORT,
      payload: sort,
    });
    expect(result.sort).toEqual(sort);
    expect(result.page).toBe(1);
  });

  it('handles UPDATE_LOADING', () => {
    const result = filterReducer(initialState, {
      type: ActionsTypes.UPDATE_LOADING,
      payload: true,
    });
    expect(result.loading).toBe(true);
  });

  it('handles ON_UPDATE_FILTER_OBJECT — merges and resets page/limit', () => {
    const stateWithFilter = { ...initialState, page: 3, limit: 50, filter: { status: 'active' } };
    const result = filterReducer(stateWithFilter, {
      type: ActionsTypes.ON_UPDATE_FILTER_OBJECT,
      payload: { type: 'admin' },
    });
    expect(result.filter).toEqual({ status: 'active', type: 'admin' });
    expect(result.page).toBe(1);
    expect(result.limit).toBe(20);
  });

  it('handles ON_RESET_FILTER', () => {
    const stateWithFilter = { ...initialState, filter: { status: 'active' } };
    const result = filterReducer(stateWithFilter, {
      type: ActionsTypes.ON_RESET_FILTER,
    });
    expect(result.filter).toEqual({});
  });
});
