export const businessSecurityPolicy = {
  publicForms: {
    maxRequests: 10,
    windowSeconds: 60,
    honeypotField: 'website',
    minimumCompletionMilliseconds: 1200,
  },
  personalData: {
    encryptAtRest: ['email', 'phone', 'full_name', 'message'],
    redactFromLogs: ['email', 'phone', 'message', 'access_token'],
  },
  admin: {
    requireMFA: true,
    sessionMinutes: 30,
    auditAllMutations: true,
    denyByDefault: true,
  },
  exports: {
    signedUrlMinutes: 15,
    requirePermission: 'export',
    auditEveryExport: true,
    preventSpreadsheetFormulaInjection: true,
  },
  sessions: {
    secure: true,
    httpOnly: true,
    sameSite: 'lax',
    rotateAfterAuthentication: true,
    csrfProtection: true,
  },
  inputs: {
    schemaValidation: true,
    parameterizedQueriesOnly: true,
    outputEncoding: true,
    contentSecurityPolicy: true,
    maximumJsonBytes: 262144,
  },
  suspiciousActivity: {
    impossibleTravel: true,
    credentialStuffing: true,
    repeatedFailures: true,
    exportAnomalies: true,
    alertAt: 'high',
  },
} as const;
