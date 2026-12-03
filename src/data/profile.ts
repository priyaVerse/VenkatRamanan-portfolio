
import profileData from '../content/profile.json';

export type ContactLink = {
  title: string;
  url: string;
  icon: string;
};

type ProfileData = Omit<typeof profileData, 'contact'> & {
  contactLinks: ContactLink[];
};

export const profile = profileData as ProfileData;

export type Profile = ProfileData;
