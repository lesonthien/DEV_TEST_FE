import {
  passwordSchema,
  confirmPasswordSchema,
  emailSchema,
  phoneNumberSchema,
} from 'src/commons/validation';
import * as yup from 'yup';

describe('passwordSchema', () => {
  it('rejects empty password', async () => {
    await expect(passwordSchema.validate('')).rejects.toThrow();
  });

  it('rejects password shorter than 8 characters', async () => {
    await expect(passwordSchema.validate('Ab1!')).rejects.toThrow(/at least eight/);
  });

  it('rejects password without uppercase', async () => {
    await expect(passwordSchema.validate('abcdefg1!')).rejects.toThrow(/uppercase/);
  });

  it('rejects password without lowercase', async () => {
    await expect(passwordSchema.validate('ABCDEFG1!')).rejects.toThrow(/lowercase/);
  });

  it('rejects password without number', async () => {
    await expect(passwordSchema.validate('Abcdefgh!')).rejects.toThrow(/number/);
  });

  it('rejects password without special character', async () => {
    await expect(passwordSchema.validate('Abcdefg1')).rejects.toThrow(/special character/);
  });

  it('rejects password longer than 20 characters', async () => {
    await expect(passwordSchema.validate('Abcdefg1!Abcdefg1!Abc')).rejects.toThrow(/exceed 20/);
  });

  it('accepts valid password', async () => {
    const result = await passwordSchema.validate('ValidPass1!');
    expect(result).toBe('ValidPass1!');
  });
});

describe('emailSchema', () => {
  it('rejects empty email', async () => {
    await expect(emailSchema.validate('')).rejects.toThrow(/required/);
  });

  it('rejects invalid email', async () => {
    await expect(emailSchema.validate('notanemail')).rejects.toThrow(/Invalid email/);
  });

  it('accepts valid email', async () => {
    const result = await emailSchema.validate('user@example.com');
    expect(result).toBe('user@example.com');
  });

  it('trims whitespace', async () => {
    const result = await emailSchema.validate('  user@example.com  ');
    expect(result).toBe('user@example.com');
  });
});

describe('phoneNumberSchema', () => {
  it('rejects empty phone number', async () => {
    await expect(phoneNumberSchema.validate('')).rejects.toThrow();
  });

  it('rejects invalid format', async () => {
    await expect(phoneNumberSchema.validate('12345')).rejects.toThrow();
  });

  it('accepts valid phone number format (XXXX XXX XXX)', async () => {
    const result = await phoneNumberSchema.validate('0123 456 789');
    expect(result).toBe('0123 456 789');
  });
});

describe('confirmPasswordSchema', () => {
  const schema = yup.object({
    password: yup.string().required(),
    confirmPassword: confirmPasswordSchema,
  });

  it('rejects when passwords do not match', async () => {
    await expect(
      schema.validate({ password: 'Password1!', confirmPassword: 'Different1!' }),
    ).rejects.toThrow(/do not match/);
  });

  it('rejects when confirm password is empty', async () => {
    await expect(
      schema.validate({ password: 'Password1!', confirmPassword: '' }),
    ).rejects.toThrow(/do not match|required/);
  });

  it('accepts when passwords match', async () => {
    const result = await schema.validate({
      password: 'Password1!',
      confirmPassword: 'Password1!',
    });
    expect(result.confirmPassword).toBe('Password1!');
  });
});
