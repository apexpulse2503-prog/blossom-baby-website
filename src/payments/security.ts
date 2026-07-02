export const paymentSecurityPolicy = {
  noCardDataOnBlossomServers: true,
  hostedOrTokenizedPaymentFields: true,
  signedWebhookVerification: true,
  webhookIdempotency: true,
  strongCustomerAuthenticationReady: true,
  taxCalculationServerSide: true,
  invoicesImmutableAfterFinalization: true,
  refundsAudited: true,
  secretsServerSideOnly: true,
} as const;
