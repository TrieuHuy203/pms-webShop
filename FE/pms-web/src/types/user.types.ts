export interface UserListItem {
  id: number;
  userName: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  isActive: boolean;
  createdDate: string;
}

export interface UserDetail extends UserListItem {
  lastModifiedDate?: string;
}

export interface UserUpdateRequest {
  userName: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  isActive: boolean;
}

export interface UserCreateRequest {
  userName: string;
  email: string;
  fullName: string;
  phoneNumber?: string;
  password: string;
  isActive: boolean;
}
