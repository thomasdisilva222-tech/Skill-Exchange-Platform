// These types mirror the DTO records in the Spring Boot backend 1:1.

export type Role = 'USER' | 'ADMIN';
export type SkillType = 'OFFERED' | 'WANTED';
export type SkillLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED' | 'EXPERT';
export type ExchangeStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';

export interface User {
  id: number;
  name: string;
  email: string;
  bio: string | null;
  location: string | null;
  role: Role;
  averageRating: number;
  ratingCount: number;
  createdAt: string;
}

export interface UserSummary {
  id: number;
  name: string;
  location: string | null;
  averageRating: number;
  ratingCount: number;
}

export interface Skill {
  id: number;
  name: string;
  category: string | null;
  description: string | null;
}

export interface UserSkill {
  id: number;
  skill: Skill;
  type: SkillType;
  level: SkillLevel | null;
  description: string | null;
}

export interface UserProfile {
  id: number;
  name: string;
  bio: string | null;
  location: string | null;
  averageRating: number;
  ratingCount: number;
  createdAt: string;
  offeredSkills: UserSkill[];
  wantedSkills: UserSkill[];
}

export interface SkillOffer {
  user: UserSummary;
  skill: Skill;
  level: SkillLevel | null;
  description: string | null;
}

export interface Match {
  user: UserSummary;
  canTeachYou: string[];
  wantsToLearnFromYou: string[];
  mutual: boolean;
}

export interface Exchange {
  id: number;
  requester: UserSummary;
  provider: UserSummary;
  offeredSkill: Skill;
  requestedSkill: Skill;
  message: string | null;
  status: ExchangeStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: number;
  exchangeId: number;
  senderId: number;
  senderName: string;
  content: string;
  sentAt: string;
}

export interface Review {
  id: number;
  exchangeId: number;
  reviewerId: number;
  reviewerName: string;
  revieweeId: number;
  rating: number;
  comment: string | null;
  createdAt: string;
}

export interface Dashboard {
  offeredSkills: number;
  wantedSkills: number;
  pendingReceived: number;
  pendingSent: number;
  activeExchanges: number;
  completedExchanges: number;
  averageRating: number;
  ratingCount: number;
}

export interface AuthResponse {
  token: string;
  tokenType: string;
  user: User;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  bio?: string;
  location?: string;
}

export interface ApiError {
  status: number;
  error: string;
  message: string;
  fieldErrors?: Record<string, string> | null;
}
