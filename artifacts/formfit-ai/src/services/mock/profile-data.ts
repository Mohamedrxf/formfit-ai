import { FitnessProfile } from '@/types';

export const mockProfile: FitnessProfile = {
  userId: 'mock-user-1',
  goal: 'Build lean muscle',
  level: 'Intermediate',
  daysPerWeek: 5,
  minutesPerSession: 60,
  diet: 'High-protein · non-vegetarian',
  weight: '78.4 kg',
  height: '181 cm',
  streak: 12,
  joined: '12 weeks ago',
};

// Extended profile for UI compatibility
export const mockProfileUI = {
  ...mockProfile,
  name: 'Alex Morgan',
  firstName: 'Alex',
  initials: 'AM',
  days: mockProfile.daysPerWeek,
  minutes: mockProfile.minutesPerSession,
};
