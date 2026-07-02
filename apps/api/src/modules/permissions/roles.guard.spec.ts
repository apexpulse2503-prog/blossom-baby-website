import { RolesGuard } from './roles.guard';

describe('RolesGuard', () => {
  it('rejects users without an administrative CRM role', () => {
    const reflector = {
      getAllAndOverride: jest.fn().mockReturnValue(['administrator']),
    };
    const guard = new RolesGuard(reflector as never);
    const context = {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: () => ({
        getRequest: () => ({ user: { roles: ['user'] } }),
      }),
    };
    expect(guard.canActivate(context as never)).toBe(false);
  });

  it('accepts content managers for CMS routes', () => {
    const reflector = { getAllAndOverride: jest.fn().mockReturnValue(['content-manager']) };
    const guard = new RolesGuard(reflector as never);
    const context = {
      getHandler: jest.fn(),
      getClass: jest.fn(),
      switchToHttp: () => ({ getRequest: () => ({ user: { roles: ['content-manager'] } }) }),
    };
    expect(guard.canActivate(context as never)).toBe(true);
  });
});
