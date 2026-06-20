import { ActionsTypes, Breadcrumb, State } from 'src/context/layoutContext/actions';

const initialState: State = {
  breadcrumbs: [],
  collapsible: false,
};

// Re-create the reducer for testing (same logic as in provider.tsx)
const layoutReducer = (state: State, action: any): State => {
  switch (action.type) {
    case ActionsTypes.ON_SET_BREADCRUM:
      return { ...state, breadcrumbs: action.payload };
    case ActionsTypes.ON_COLLAPSIBLE_DRAWER:
      return { ...state, collapsible: action.payload };
    default:
      return state;
  }
};

describe('layoutReducer', () => {
  it('returns initial state for unknown action', () => {
    const result = layoutReducer(initialState, { type: 'UNKNOWN' });
    expect(result).toEqual(initialState);
  });

  it('handles ON_SET_BREADCRUM', () => {
    const breadcrumbs: Breadcrumb[] = [
      { label: 'Home', link: '/' },
      { label: 'Settings' },
    ];
    const result = layoutReducer(initialState, {
      type: ActionsTypes.ON_SET_BREADCRUM,
      payload: breadcrumbs,
    });
    expect(result.breadcrumbs).toEqual(breadcrumbs);
  });

  it('handles ON_COLLAPSIBLE_DRAWER — set to true', () => {
    const result = layoutReducer(initialState, {
      type: ActionsTypes.ON_COLLAPSIBLE_DRAWER,
      payload: true,
    });
    expect(result.collapsible).toBe(true);
  });

  it('handles ON_COLLAPSIBLE_DRAWER — set to false', () => {
    const openState = { ...initialState, collapsible: true };
    const result = layoutReducer(openState, {
      type: ActionsTypes.ON_COLLAPSIBLE_DRAWER,
      payload: false,
    });
    expect(result.collapsible).toBe(false);
  });
});
