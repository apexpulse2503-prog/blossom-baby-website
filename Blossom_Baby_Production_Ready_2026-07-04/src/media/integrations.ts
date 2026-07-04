import type { PodcastEpisode, VideoItem } from './types';

export interface YouTubeProvider {
  getChannel(): Promise<{ id: string; title: string } | null>;
  getLatestVideos(): Promise<VideoItem[]>;
  getPlaylists(): Promise<{ id: string; title: string }[]>;
  getStatistics(): Promise<Record<string, number>>;
}

export interface InstagramProvider {
  getPosts(): Promise<VideoItem[]>;
  getReels(): Promise<VideoItem[]>;
  getStories(): Promise<VideoItem[]>;
  getHighlights(): Promise<{ id: string; title: string }[]>;
}

export interface TikTokProvider {
  getLatestVideos(): Promise<VideoItem[]>;
  getTrendingVideos(): Promise<VideoItem[]>;
  getMostViewedVideos(): Promise<VideoItem[]>;
}

export interface PodcastProvider {
  getEpisodes(): Promise<PodcastEpisode[]>;
  getFeedUrl(): Promise<string | null>;
}
