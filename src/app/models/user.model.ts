export enum UserRole {
    ADMIN = 'admin',
    MANAGER = 'manager',
    HR = 'hr',
    USER = 'user',
    GUEST = 'guest'
}

export interface User {
    id: string;
    name: string; 
    email: string; 
    role: UserRole; 
    avatar?: string;
    permission?: string[];
    permissions?: string[];
    createdAt?: Date;
}

export interface AuthState {
    user: User | null; 
    isAuthenticated: boolean; 
    token: string | null;
}
