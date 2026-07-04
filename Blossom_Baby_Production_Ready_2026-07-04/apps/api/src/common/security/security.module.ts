import { Global, Module } from '@nestjs/common';
import { EncryptionService } from './encryption.service';
import { LoginProtectionService } from './login-protection.service';
import { SecurityEventsService } from './security-events.service';
@Global()
@Module({
  providers: [
    EncryptionService,
    LoginProtectionService,
    SecurityEventsService,
  ],
  exports: [
    EncryptionService,
    LoginProtectionService,
    SecurityEventsService,
  ],
})
export class SecurityModule {}
