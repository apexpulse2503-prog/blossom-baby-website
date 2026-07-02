import type { LeiaArticle, PodcastEpisode, VideoItem } from './types';
import type { SocialChannel } from '../social/channels';
import type { NewsletterId } from '../newsletter/config';

export interface LeiaMediaAdminService {
  saveVideo(video: VideoItem): Promise<void>;
  saveArticle(article: LeiaArticle): Promise<void>;
  savePodcast(episode: PodcastEpisode): Promise<void>;
  saveSocialChannel(channel: SocialChannel): Promise<void>;
  saveNewsletter(id: NewsletterId, settings: Record<string, unknown>): Promise<void>;
  saveCategory(id: string, settings: Record<string, unknown>): Promise<void>;
}
