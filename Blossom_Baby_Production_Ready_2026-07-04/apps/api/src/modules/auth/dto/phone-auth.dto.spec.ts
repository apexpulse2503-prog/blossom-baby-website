import { validate } from 'class-validator';
import { PhoneLoginDto, PhoneRegisterDto } from './phone-auth.dto';

describe('phone authentication DTOs', () => {
  it('accepts international E.164 phone registration', async () => {
    const dto = Object.assign(new PhoneRegisterDto(), {
      phone: '+380501234567',
      password: 'SecurePassword1',
    });
    expect(await validate(dto)).toHaveLength(0);
  });

  it('rejects local-format phone login', async () => {
    const dto = Object.assign(new PhoneLoginDto(), {
      phone: '0501234567',
      password: 'password',
    });
    expect(await validate(dto)).not.toHaveLength(0);
  });
});
