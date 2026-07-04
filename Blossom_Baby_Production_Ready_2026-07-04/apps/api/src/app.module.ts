import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_FILTER, APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import appConfig from './config/app.config';
import { environmentValidationSchema } from './config/environment.validation';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';
import { RequestLoggingInterceptor } from './common/interceptors/request-logging.interceptor';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { RequestContextMiddleware } from './common/middleware/request-context.middleware';
import { DatabaseModule } from './database/database.module';
import { RedisModule } from './infrastructure/redis/redis.module';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { FeatureFlagsModule } from './modules/feature-flags/feature-flags.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { PermissionsModule } from './modules/permissions/permissions.module';
import { SessionsModule } from './modules/sessions/sessions.module';
import { StorageModule } from './modules/storage/storage.module';
import { UsersModule } from './modules/users/users.module';
import { FormsModule } from './modules/forms/forms.module';
import { LeadsModule } from './modules/leads/leads.module';
import { CrmModule } from './modules/crm/crm.module';
import { NewsletterModule } from './modules/newsletter/newsletter.module';
import { BusinessAccountsModule } from './modules/business-accounts/business-accounts.module';
import { HealthcarePartnersModule } from './modules/healthcare-partners/healthcare-partners.module';
import { AdvertisersModule } from './modules/advertisers/advertisers.module';
import { InvestorsModule } from './modules/investors/investors.module';
import { PartnersModule } from './modules/partners/partners.module';
import { EmailModule } from './modules/email/email.module';
import { AdvertisingModule } from './modules/advertising/advertising.module';
import { CampaignsModule } from './modules/campaigns/campaigns.module';
import { PlacementsModule } from './modules/placements/placements.module';
import { CreativesModule } from './modules/creatives/creatives.module';
import { MediaModule } from './modules/media/media.module';
import { CmsModule } from './modules/cms/cms.module';
import { ArticlesModule } from './modules/articles/articles.module';
import { VideosModule } from './modules/videos/videos.module';
import { PodcastModule } from './modules/podcast/podcast.module';
import { KnowledgeModule } from './modules/knowledge/knowledge.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { TagsModule } from './modules/tags/tags.module';
import { FilesModule } from './modules/files/files.module';
import { SeoModule } from './modules/seo/seo.module';
import { ContentAnalyticsModule } from './modules/analytics/content-analytics.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';
import { EventsModule } from './modules/events/events.module';
import { TrackingModule } from './modules/tracking/tracking.module';
import { BusinessIntelligenceModule } from './modules/business-intelligence/business-intelligence.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { ReportsModule } from './modules/reports/reports.module';
import { LeiaModule } from './modules/leia/leia.module';
import { ConversationsModule } from './modules/conversations/conversations.module';
import { RecommendationsModule } from './modules/recommendations/recommendations.module';
import { KnowledgeEngineModule } from './modules/knowledge-engine/knowledge-engine.module';
import { SearchModule } from './modules/search/search.module';
import { PersonalizationModule } from './modules/personalization/personalization.module';
import { InsightsModule } from './modules/insights/insights.module';
import { SecurityModule } from './common/security/security.module';
import { InfrastructureModule } from './infrastructure/infrastructure.module';
import { AdaptiveRateLimitGuard } from './common/security/adaptive-rate-limit.guard';
import { MarketplaceModule } from './modules/marketplace/marketplace.module';
import { PremiumModule } from './modules/premium/premium.module';
import { SubscriptionsModule } from './modules/subscriptions/subscriptions.module';
import { FamilyModule } from './modules/family/family.module';
import { ChildrenModule } from './modules/children/children.module';
import { CommunityModule } from './modules/community/community.module';
import { MessagingModule } from './modules/messaging/messaging.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { TelemedicineModule } from './modules/telemedicine/telemedicine.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { AchievementsModule } from './modules/achievements/achievements.module';
import { ReferralModule } from './modules/referral/referral.module';
import { FamilyHubModule } from './modules/family-hub/family-hub.module';
import { TimelineModule } from './modules/timeline/timeline.module';
import { DocumentsModule } from './modules/documents/documents.module';
import { HealthRecordsModule } from './modules/health-records/health-records.module';
import { HealthcareNetworkModule } from './modules/healthcare-network/healthcare-network.module';
import { DirectoryModule } from './modules/directory/directory.module';
import { ReferralsModule } from './modules/referrals/referrals.module';
import { RewardsModule } from './modules/rewards/rewards.module';
import { NotificationsCenterModule } from './modules/notifications-center/notifications-center.module';
import { CalendarModule } from './modules/calendar/calendar.module';
import { TasksModule } from './modules/tasks/tasks.module';
import { SmartAutomationModule } from './modules/smart-automation/smart-automation.module';
import { IntegrationsModule } from './modules/integrations/integrations.module';
import { OrchestrationModule } from './modules/orchestration/orchestration.module';
import { IdentityPlatformModule } from './modules/identity-platform/identity-platform.module';
import { LocalizationCoreModule } from './modules/localization-core/localization-core.module';
import { MonetizationModule } from './modules/monetization/monetization.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { OperationsModule } from './modules/operations/operations.module';
import { ContactsModule } from './modules/contacts/contacts.module';
import { LegalModule } from './modules/legal/legal.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig],
      validationSchema: environmentValidationSchema,
      validationOptions: { abortEarly: false },
    }),
    SecurityModule,
    InfrastructureModule,
    ThrottlerModule.forRoot([
      {
        name: 'default',
        ttl: 60_000,
        limit: 120,
      },
    ]),
    DatabaseModule,
    RedisModule,
    PermissionsModule,
    AuthModule,
    UsersModule,
    SessionsModule,
    HealthModule,
    FeatureFlagsModule,
    StorageModule,
    NotificationsModule,
    EmailModule,
    LeadsModule,
    FormsModule,
    CrmModule,
    NewsletterModule,
    BusinessAccountsModule,
    HealthcarePartnersModule,
    AdvertisersModule,
    InvestorsModule,
    PartnersModule,
    AdvertisingModule,
    CampaignsModule,
    PlacementsModule,
    CreativesModule,
    MediaModule,
    CmsModule,
    ArticlesModule,
    VideosModule,
    PodcastModule,
    KnowledgeModule,
    CategoriesModule,
    TagsModule,
    FilesModule,
    SeoModule,
    ContentAnalyticsModule,
    AnalyticsModule,
    EventsModule,
    TrackingModule,
    BusinessIntelligenceModule,
    DashboardModule,
    ReportsModule,
    LeiaModule,
    ConversationsModule,
    RecommendationsModule,
    KnowledgeEngineModule,
    SearchModule,
    PersonalizationModule,
    InsightsModule,
    MarketplaceModule,
    PremiumModule,
    SubscriptionsModule,
    FamilyModule,
    ChildrenModule,
    CommunityModule,
    MessagingModule,
    AppointmentsModule,
    TelemedicineModule,
    PaymentsModule,
    AchievementsModule,
    ReferralModule,
    FamilyHubModule,
    TimelineModule,
    DocumentsModule,
    HealthRecordsModule,
    HealthcareNetworkModule,
    DirectoryModule,
    ReferralsModule,
    RewardsModule,
    NotificationsCenterModule,
    CalendarModule,
    TasksModule,
    SmartAutomationModule,
    IntegrationsModule,
    OrchestrationModule,
    IdentityPlatformModule,
    LocalizationCoreModule,
    MonetizationModule,
    WebhooksModule,
    OperationsModule,
    ContactsModule,
    LegalModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_GUARD, useClass: AdaptiveRateLimitGuard },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: RequestLoggingInterceptor },
    { provide: APP_INTERCEPTOR, useClass: ResponseInterceptor },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestContextMiddleware).forRoutes('*');
  }
}
