import instance from './axios';

export interface UserProfile {
    id: number;
    name: string;
    email: string;
}

interface LoginCredentials {
    email: string;
    password: string;
}

interface AuthResponse {
    status: boolean;
    token: string;
    user: UserProfile;
    message?: string;
}

export const authService = {
    login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
        const response = await instance.post('/login', credentials);
        if (response.data.token) {
            localStorage.setItem('bange_token', response.data.token);
            localStorage.setItem('bange_user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

    logout: async (): Promise<void> => {
        try {
            await instance.post('/logout');
        } finally {
            localStorage.removeItem('bange_token');
            localStorage.removeItem('bange_user');
        }
    },

    updateProfile: async (data: Partial<UserProfile>) => {
        const response = await instance.post('/profile/update', data);
        if (response.data.user) {
            localStorage.setItem('bange_user', JSON.stringify(response.data.user));
        }
        return response.data;
    },

   changePassword: async (data: Record<string, string>) => { 
     return await instance.post('/profile/change-password', data);
    }
};