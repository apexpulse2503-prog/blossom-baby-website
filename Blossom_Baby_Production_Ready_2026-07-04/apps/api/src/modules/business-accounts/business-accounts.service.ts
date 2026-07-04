import { Injectable } from '@nestjs/common';
import {
  AdvertisingInterest,
  BusinessAccountType,
  HealthcarePartnerType,
  LeadType,
  Prisma,
} from '@prisma/client';
import type { CreateFormSubmissionDto } from '../forms/dto/create-form-submission.dto';

@Injectable()
export class BusinessAccountsService {
  async createForLead(
    tx: Prisma.TransactionClient,
    lead: { id: string; leadType: LeadType; email: string | null },
    input: CreateFormSubmissionDto,
  ) {
    const accountType = this.accountType(lead.leadType);
    const email = lead.email;
    if (!accountType || !email) return null;
    const companyName =
      input.company ??
      this.stringAttribute(input, 'company') ??
      this.stringAttribute(input, 'organization') ??
      input.fullName ??
      'Individual contact';

    const account = await tx.businessAccount.create({
      data: {
        leadId: lead.id,
        companyName,
        contactName: input.fullName,
        email,
        phone: input.phone,
        country: input.country?.toUpperCase(),
        website: input.website ?? this.stringAttribute(input, 'website'),
        industry: input.industry ?? this.stringAttribute(input, 'industry'),
        accountType,
      },
    });

    if (accountType === BusinessAccountType.HEALTHCARE) {
      await tx.healthcarePartnerProfile.create({
        data: {
          businessAccountId: account.id,
          type: this.healthcareType(input.organizationType ?? input.leadType),
          name: companyName,
          specialization: input.specialization ?? this.stringAttribute(input, 'specialization'),
          country: input.country?.toUpperCase(),
          city: input.city,
          website: input.website ?? this.stringAttribute(input, 'website'),
          email,
          phone: input.phone,
        },
      });
    }
    if (accountType === BusinessAccountType.ADVERTISER) {
      await tx.advertiserProfile.create({
        data: {
          businessAccountId: account.id,
          companyName,
          industry: input.industry ?? this.stringAttribute(input, 'industry'),
          country: input.country?.toUpperCase(),
          website: input.website ?? this.stringAttribute(input, 'website'),
          contactPerson: input.fullName,
          email,
          phone: input.phone,
          budgetRange:
            input.budgetRange ?? this.stringAttribute(input, 'advertisingBudget'),
          campaignInterest:
            input.campaignInterest ?? this.stringAttribute(input, 'campaignInterest'),
          preferredFormats: this.advertisingFormats(input.preferredFormats),
        },
      });
      await tx.advertiser.create({
        data: {
          businessAccountId: account.id,
          name: companyName,
          billingEmail: email,
          status: 'pending',
        },
      });
    }
    if (accountType === BusinessAccountType.INVESTOR) {
      await tx.investorProfile.create({
        data: {
          businessAccountId: account.id,
          name: input.fullName,
          company: companyName,
          country: input.country?.toUpperCase(),
          email,
          phone: input.phone,
          investmentRange:
            input.investmentRange ?? this.stringAttribute(input, 'investmentSize'),
          investmentType: input.investmentType,
          message: input.message,
        },
      });
    }
    return account;
  }

  private accountType(leadType: LeadType): BusinessAccountType | null {
    const mapping: Partial<Record<LeadType, BusinessAccountType>> = {
      HEALTHCARE_PARTNER: BusinessAccountType.HEALTHCARE,
      ADVERTISER: BusinessAccountType.ADVERTISER,
      INVESTOR: BusinessAccountType.INVESTOR,
      PARTNER: BusinessAccountType.PARTNER,
      PRESS: BusinessAccountType.MEDIA,
      MEDIA_CONTACT: BusinessAccountType.MEDIA,
    };
    return mapping[leadType] ?? null;
  }

  private healthcareType(value?: string) {
    const normalized = value?.toUpperCase().replaceAll('-', '_');
    return Object.values(HealthcarePartnerType).includes(normalized as HealthcarePartnerType)
      ? (normalized as HealthcarePartnerType)
      : HealthcarePartnerType.DOCTOR;
  }

  private advertisingFormats(values?: string[]) {
    return (values ?? [])
      .map((value) => value.toUpperCase().replaceAll('-', '_'))
      .filter((value): value is AdvertisingInterest =>
        Object.values(AdvertisingInterest).includes(value as AdvertisingInterest),
      );
  }

  private stringAttribute(input: CreateFormSubmissionDto, key: string) {
    const value = input.attributes?.[key];
    return typeof value === 'string' && value.trim() ? value.trim() : undefined;
  }
}
