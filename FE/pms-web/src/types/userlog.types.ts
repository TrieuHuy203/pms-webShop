export interface UserLogListItem {
  id: number;
  userId: number;
  userName: string;
  email: string;
  action: string;
  ipAddress?: string;
  userAgent?: string;
  note?: string;
  createdAt: string;
}
