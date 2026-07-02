export type WorkflowStatus = 'DRAFT' | 'REVIEW' | 'PUBLISHED' | 'ARCHIVED';
export type LocalizedField = Record<string, string>;

export type CmsDocument = {
  id: string; type: 'page'|'article'|'faq'|'leia-story'|'knowledge'|'press'|'investor-material'|'advertiser-material'|'legal';
  slug: string; locale: string; status: WorkflowStatus; title: string; markdown?: string; richText?: unknown;
  seo?: { title?: string; description?: string; canonical?: string; keywords?: string[]; openGraph?: Record<string,unknown>; schema?: Record<string,unknown> };
  scheduledAt?: string; autosavedAt?: string; version: number; createdBy: string; updatedBy: string;
};
export interface CmsRepository { list(type: CmsDocument['type'], filters?: Record<string,string>): Promise<CmsDocument[]>; create(document: Omit<CmsDocument,'id'|'version'>): Promise<CmsDocument>; update(id: string, patch: Partial<CmsDocument>): Promise<CmsDocument>; transition(id: string, status: WorkflowStatus): Promise<CmsDocument>; preview(id: string): Promise<string>; history(id: string): Promise<CmsDocument[]>; }

export type MediaLibraryAsset = { id:string; kind:'image'|'video'|'pdf'|'presentation'|'document'; folder?:string; tags:string[]; url:string; thumbnail?:string; metadata:Record<string,unknown>; version:number; deletedAt?:string };
export interface MediaLibraryRepository { search(query:string, filters?:Record<string,string>):Promise<MediaLibraryAsset[]>; prepareUpload(input:{name:string;mimeType:string;size:number;folder?:string}):Promise<{uploadUrl:string;assetId:string}>; replace(id:string,input:{name:string;mimeType:string;size:number}):Promise<{uploadUrl:string}>; restore(id:string):Promise<MediaLibraryAsset>; history(id:string):Promise<MediaLibraryAsset[]>; }

export type LeadPipelineStatus = 'NEW'|'CONTACTED'|'QUALIFIED'|'NEGOTIATION'|'ACCEPTED'|'REJECTED'|'ARCHIVED';
export type CrmLeadRecord = { id:string; type:'family'|'advertiser'|'investor'|'healthcare'|'contact'; name?:string; email:string; country?:string; language:string; source:string; status:LeadPipelineStatus; tags:string[]; assignedTo?:string; notes:number; updatedAt:string };
export interface CrmRepository { list(filters?:Record<string,string>):Promise<CrmLeadRecord[]>; update(id:string,patch:Partial<CrmLeadRecord>):Promise<CrmLeadRecord>; assign(id:string,userId:string):Promise<void>; archive(id:string):Promise<void>; exportCsv(filters?:Record<string,string>):Promise<Blob>; activity(id:string):Promise<unknown[]>; }

export type AdminNotification = { id:string; type:'registration'|'advertiser'|'investor'|'healthcare'|'system'|'publishing'; priority:'low'|'normal'|'high'|'critical'; readAt?:string; createdAt:string; payload:Record<string,unknown> };
export type BackupRequest = { type:'database'|'content'|'media'|'leads'|'translations'|'settings'; encrypted:boolean };
export type SystemHealth = { database:string; storage:string; email:string; analytics:string; api:string; cdn:string; ssl:string; cron:string; localization:string; media:string; build:string };
export type FormDefinition = { id:string; type:'contact'|'advertiser'|'investor'|'healthcare'|'partnership'|'early-access'; locale:string; fields:Array<{id:string;type:string;labelKey:string;required:boolean;validation?:Record<string,unknown>}>; version:number; status:WorkflowStatus };
