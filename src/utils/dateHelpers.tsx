import type { Campaign, CampaignStatus } from '../types';

/**
 * Get the status of a campaign based on its dates
 */
export const getCampaignStatus = (campaign: Campaign): CampaignStatus => {
  const now = new Date();
  const goLive = new Date(campaign.goLiveDate);
  const exit = new Date(campaign.exitDate);

  if (now < goLive) {
    return 'future';
  } else if (now >= goLive && now <= exit) {
    return 'active';
  } else {
    return 'past';
  }
};

/**
 * Format a date string to a short format (MMM DD)
 */
export const formatDateShort = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Format a date string to a long format (Month DD, YYYY)
 */
export const formatDateLong = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  };
  return date.toLocaleDateString('en-US', options);
};

/**
 * Get the color associated with a campaign status
 */
export const getStatusColor = (status: CampaignStatus): string => {
  const colors = {
    future: '#9E9E9E',   // Gray
    active: '#4CAF50',   // Green
    past: '#757575',     // Dark Gray
  };
  return colors[status];
};

/**
 * Format a relative date (e.g., "2 days ago", "in 3 days")
 */
export const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = date.getTime() - now.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return 'Today';
  } else if (diffDays === 1) {
    return 'Tomorrow';
  } else if (diffDays === -1) {
    return 'Yesterday';
  } else if (diffDays > 1) {
    return `in ${diffDays} days`;
  } else {
    return `${Math.abs(diffDays)} days ago`;
  }
};
