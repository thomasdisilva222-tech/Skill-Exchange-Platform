import api from './client';
import type {
  AuthResponse, Dashboard, Exchange, ExchangeStatus, Match, Message, RegisterPayload,
  Review, Skill, SkillLevel, SkillOffer, SkillType, User, UserProfile, UserSkill,
} from './types';

export const authApi = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),
  register: (data: RegisterPayload) =>
    api.post<AuthResponse>('/auth/register', data).then((r) => r.data),
};

export const userApi = {
  me: () => api.get<User>('/users/me').then((r) => r.data),
  updateMe: (data: { name: string; bio: string; location: string }) =>
    api.put<User>('/users/me', data).then((r) => r.data),
  profile: (id: number) => api.get<UserProfile>(`/users/${id}`).then((r) => r.data),
  reviews: (id: number) => api.get<Review[]>(`/users/${id}/reviews`).then((r) => r.data),
  search: (skill: string) =>
    api.get<SkillOffer[]>('/users/search', { params: { skill } }).then((r) => r.data),
};

export const skillApi = {
  list: (params?: { category?: string; q?: string }) =>
    api.get<Skill[]>('/skills', { params }).then((r) => r.data),
  categories: () => api.get<string[]>('/skills/categories').then((r) => r.data),
  create: (data: { name: string; category?: string; description?: string }) =>
    api.post<Skill>('/skills', data).then((r) => r.data),
};

export const userSkillApi = {
  mine: (type?: SkillType) =>
    api.get<UserSkill[]>('/user-skills', { params: type ? { type } : {} }).then((r) => r.data),
  add: (data: { skillId: number; type: SkillType; level?: SkillLevel; description?: string }) =>
    api.post<UserSkill>('/user-skills', data).then((r) => r.data),
  remove: (id: number) => api.delete(`/user-skills/${id}`),
};

export const matchApi = {
  list: () => api.get<Match[]>('/matches').then((r) => r.data),
};

export const exchangeApi = {
  create: (data: {
    providerId: number;
    offeredSkillId: number;
    requestedSkillId: number;
    message?: string;
  }) => api.post<Exchange>('/exchanges', data).then((r) => r.data),
  list: (box: 'all' | 'sent' | 'received' = 'all', status?: ExchangeStatus) =>
    api.get<Exchange[]>('/exchanges', { params: { box, ...(status ? { status } : {}) } }).then((r) => r.data),
  get: (id: number) => api.get<Exchange>(`/exchanges/${id}`).then((r) => r.data),
  accept: (id: number) => api.put<Exchange>(`/exchanges/${id}/accept`).then((r) => r.data),
  reject: (id: number) => api.put<Exchange>(`/exchanges/${id}/reject`).then((r) => r.data),
  cancel: (id: number) => api.put<Exchange>(`/exchanges/${id}/cancel`).then((r) => r.data),
  complete: (id: number) => api.put<Exchange>(`/exchanges/${id}/complete`).then((r) => r.data),
  messages: (id: number) => api.get<Message[]>(`/exchanges/${id}/messages`).then((r) => r.data),
  sendMessage: (id: number, content: string) =>
    api.post<Message>(`/exchanges/${id}/messages`, { content }).then((r) => r.data),
  review: (id: number, rating: number, comment?: string) =>
    api.post<Review>(`/exchanges/${id}/reviews`, { rating, comment }).then((r) => r.data),
};

export const dashboardApi = {
  get: () => api.get<Dashboard>('/dashboard').then((r) => r.data),
};
