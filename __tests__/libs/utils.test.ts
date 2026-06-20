import {
  formatString,
  formatMoney,
  removeSpecialCharactersAndSpaces,
  getLinkImage,
  convertMoneyToNumber,
  phoneNumberToString,
} from 'src/libs/utils';

jest.mock('js-cookie', () => ({
  get: jest.fn().mockReturnValue('en'),
}));

describe('formatString', () => {
  it('returns empty string for falsy value', () => {
    expect(formatString('', {})).toBe('');
  });

  it('replaces {var} placeholders', () => {
    expect(formatString('Hello {name}!', { name: 'World' })).toBe('Hello World!');
  });

  it('replaces :var placeholders', () => {
    expect(formatString('Hello :name!', { name: 'World' })).toBe('Hello World!');
  });

  it('replaces multiple placeholders', () => {
    expect(formatString('{greeting} {name}', { greeting: 'Hi', name: 'Bob' })).toBe('Hi Bob');
  });

  it('replaces missing variables with empty string', () => {
    expect(formatString('Hello {name}', {})).toBe('Hello ');
  });
});

describe('formatMoney', () => {
  it('formats zero', () => {
    const result = formatMoney(0);
    expect(result.trim()).toBe('0');
  });

  it('formats positive integer', () => {
    const result = formatMoney(1000);
    expect(result.trim()).toBe('1,000');
  });

  it('formats large number with thousands separator', () => {
    const result = formatMoney(1234567);
    expect(result.trim()).toBe('1,234,567');
  });

  it('formats negative number', () => {
    const result = formatMoney(-500);
    expect(result.trim()).toMatch(/^-500/);
  });

  it('formats number with decimals', () => {
    const result = formatMoney(1234.56);
    expect(result.trim()).toBe('1,234.56');
  });

  it('uses default amount of 0', () => {
    const result = formatMoney();
    expect(result.trim()).toBe('0');
  });
});

describe('removeSpecialCharactersAndSpaces', () => {
  it('removes spaces', () => {
    expect(removeSpecialCharactersAndSpaces('hello world')).toBe('helloworld');
  });

  it('removes special characters', () => {
    expect(removeSpecialCharactersAndSpaces('hello@world!')).toBe('helloworld');
  });

  it('keeps alphanumeric and underscores', () => {
    expect(removeSpecialCharactersAndSpaces('hello_123')).toBe('hello_123');
  });

  it('returns empty string for all special characters', () => {
    expect(removeSpecialCharactersAndSpaces('@#$%')).toBe('');
  });
});

describe('getLinkImage', () => {
  it('constructs image URL from env and image name', () => {
    const original = process.env.NEXT_PUBLIC_IMAGE_ENDPOINT;
    process.env.NEXT_PUBLIC_IMAGE_ENDPOINT = 'https://cdn.example.com';
    expect(getLinkImage('avatar')).toBe('https://cdn.example.com/avatar.png');
    process.env.NEXT_PUBLIC_IMAGE_ENDPOINT = original;
  });
});

describe('convertMoneyToNumber', () => {
  it('converts simple number string', () => {
    expect(convertMoneyToNumber('1000')).toBe(1000);
  });

  it('removes commas and converts', () => {
    expect(convertMoneyToNumber('1,000,000')).toBe(1000000);
  });

  it('uses default value of 0', () => {
    expect(convertMoneyToNumber()).toBe(0);
  });

  it('throws on invalid input', () => {
    expect(() => convertMoneyToNumber('abc')).toThrow('Invalid input: not a valid number');
  });
});

describe('phoneNumberToString', () => {
  it('removes spaces from phone number', () => {
    expect(phoneNumberToString('0123 456 789')).toBe('0123456789');
  });

  it('returns same string if no spaces', () => {
    expect(phoneNumberToString('0123456789')).toBe('0123456789');
  });
});
