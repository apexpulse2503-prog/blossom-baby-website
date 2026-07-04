export const authenticationPolicy = {
  passwords: {
    minimumLength: 12,
    breachedPasswordCheck: true,
    maximumAttempts: 5,
    lockoutMinutes: 15,
  },
  oneTimeCodes: {
    lifetimeMinutes: 10,
    maximumAttempts: 5,
    singleUse: true,
  },
  magicLinks: {
    lifetimeMinutes: 15,
    singleUse: true,
    bindToRequestingDeviceWhenPossible: true,
  },
  sessions: {
    accessTokenMinutes: 15,
    refreshTokenDays: 30,
    rotateRefreshTokens: true,
    revokeOnReuse: true,
    administratorMFARequired: true,
  },
  federation: {
    validateState: true,
    validateNonce: true,
    validatePkce: true,
    accountLinkingRequiresReauthentication: true,
  },
} as const;
