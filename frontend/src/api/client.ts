import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000, // 10 second timeout
});

// Request interceptor for logging
apiClient.interceptors.request.use(
    (config) => {
        console.log(`🌐 API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('🚨 API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
    (response) => {
        console.log(`✅ API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        if (error.response) {
            // Server responded with error status
            console.error(`❌ API Error ${error.response.status}:`, error.response.data);
        } else if (error.request) {
            // Request made but no response received
            console.error('❌ API No Response:', error.request);
            error.message = 'Backend server is not responding. Please ensure the backend is running.';
        } else {
            // Error in request setup
            console.error('❌ API Request Setup Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export interface CreatePasteRequest {
    content: string;
    ttl_seconds?: number;
    max_views?: number;
}

export interface CreatePasteResponse {
    id: string;
    url: string;
}

export interface PasteResponse {
    content: string;
    remaining_views: number | null;
    expires_at: string | null;
}

export interface ErrorResponse {
    error: string;
    message: string;
}

export const pasteApi = {
    createPaste: async (data: CreatePasteRequest): Promise<CreatePasteResponse> => {
        console.log('🚀 API: Creating paste with data:', data);
        const response = await apiClient.post<CreatePasteResponse>('/api/pastes', data);
        console.log('✅ API: Paste created, response:', response.data);
        return response.data;
    },

    getPaste: async (id: string): Promise<PasteResponse> => {
        console.log('🔍 API: Fetching paste with ID:', id);
        console.log('🔍 API: Request URL:', `${API_BASE_URL}/api/pastes/${id}`);
        const response = await apiClient.get<PasteResponse>(`/api/pastes/${id}`);
        console.log('✅ API: Paste fetched, response:', response.data);
        return response.data;
    },

    healthCheck: async (): Promise<{ ok: boolean }> => {
        const response = await apiClient.get<{ ok: boolean }>('/api/healthz');
        return response.data;
    },
};
