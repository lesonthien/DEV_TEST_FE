import Cookies from 'js-cookie';
import { getLocale, setLocale } from 'src/libs/languageUtils';

jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
}));

describe('setLocale', () => {
  it('sets locale cookie with 365 day expiry', () => {
    setLocale('vn');
    expect(Cookies.set).toHaveBeenCalledWith('locale', 'vn', { expires: 365 });
  });
});

describe('getLocale', () => {
  it('returns cookie locale when set', () => {
    (Cookies.get as jest.Mock).mockReturnValue('vn');
    expect(getLocale()).toBe('vn');
  });

  it('returns DEFAULT_LANGUAGE when cookie is not set', () => {
    (Cookies.get as jest.Mock).mockReturnValue(undefined);
    expect(getLocale()).toBe('en');
  });
});
