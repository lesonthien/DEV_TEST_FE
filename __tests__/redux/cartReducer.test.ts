import { cartReducer } from 'src/redux/cart/cartReducer';
import { ADD_ITEM_TO_CART, CartState, DELETE_CART_ITEM, UPDATE_LIST_CART } from 'src/redux/cart/cartType';
import { CartType } from 'src/types/cart';

const mockCartItem: CartType = {
  id: '1',
  quantity: 2,
  package: { productid: 'prod-1', price_to_app: 100 },
};

const mockCartItem2: CartType = {
  id: '2',
  quantity: 1,
  package: { productid: 'prod-2', price_to_app: 200 },
};

const initialState: CartState = {
  carts: [],
  total: 0,
};

describe('cartReducer', () => {
  it('returns initial state for unknown action', () => {
    const result = cartReducer(initialState, { type: 'UNKNOWN' } as any);
    expect(result).toEqual(initialState);
  });

  describe('ADD_ITEM_TO_CART', () => {
    it('adds a new item to empty cart', () => {
      const action = { type: ADD_ITEM_TO_CART as typeof ADD_ITEM_TO_CART, payload: mockCartItem };
      const result = cartReducer(initialState, action);
      expect(result.carts).toHaveLength(1);
      expect(result.carts[0]).toEqual(mockCartItem);
    });

    it('increments quantity if item already exists', () => {
      const stateWithItem: CartState = {
        carts: [{ ...mockCartItem }],
        total: 0,
      };
      const action = {
        type: ADD_ITEM_TO_CART as typeof ADD_ITEM_TO_CART,
        payload: { ...mockCartItem, quantity: 3 },
      };
      const result = cartReducer(stateWithItem, action);
      expect(result.carts).toHaveLength(1);
      expect(result.carts[0].quantity).toBe(5);
    });

    it('adds new item when product id is different', () => {
      const stateWithItem: CartState = {
        carts: [mockCartItem],
        total: 0,
      };
      const action = {
        type: ADD_ITEM_TO_CART as typeof ADD_ITEM_TO_CART,
        payload: mockCartItem2,
      };
      const result = cartReducer(stateWithItem, action);
      expect(result.carts).toHaveLength(2);
    });
  });

  describe('DELETE_CART_ITEM', () => {
    it('removes item by id', () => {
      const stateWithItems: CartState = {
        carts: [mockCartItem, mockCartItem2],
        total: 0,
      };
      const action = { type: DELETE_CART_ITEM as typeof DELETE_CART_ITEM, payload: '1' };
      const result = cartReducer(stateWithItems, action);
      expect(result.carts).toHaveLength(1);
      expect(result.carts[0].id).toBe('2');
    });

    it('returns same carts if id not found', () => {
      const stateWithItems: CartState = {
        carts: [mockCartItem],
        total: 0,
      };
      const action = { type: DELETE_CART_ITEM as typeof DELETE_CART_ITEM, payload: 'nonexistent' };
      const result = cartReducer(stateWithItems, action);
      expect(result.carts).toHaveLength(1);
    });
  });

  describe('UPDATE_LIST_CART', () => {
    it('updates list and calculates total', () => {
      const items = [mockCartItem, mockCartItem2];
      const action = {
        type: UPDATE_LIST_CART as typeof UPDATE_LIST_CART,
        payload: items,
      };
      const result = cartReducer(initialState, action);
      expect(result.carts).toEqual(items);
      expect(result.total).toBe(100 * 2 + 200 * 1);
    });

    it('sets total to 0 for empty list', () => {
      const action = {
        type: UPDATE_LIST_CART as typeof UPDATE_LIST_CART,
        payload: [],
      };
      const result = cartReducer(initialState, action);
      expect(result.carts).toEqual([]);
      expect(result.total).toBe(0);
    });
  });
});
