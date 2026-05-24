import type {
  User,
  Issue,
  LoginResponse,
  ApiResponse,
  IssueFilters,
  CreateIssuePayload,
  UpdateIssuePayload,
} from "./types";

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://assignment-2-sable-chi.vercel.app";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("devpulse_token");
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getToken();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: token } : {}),
    ...(options.headers as Record<string, string>),
  };

  const res = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const data: ApiResponse<T> = await res.json();

  if (!data.success) {
    throw new Error(data.message || "Request failed");
  }

  return data.data;
}

export const api = {
  auth: {
    signup: (body: {
      name: string;
      email: string;
      password: string;
      role: string;
    }): Promise<User> =>
      request<User>("/api/auth/signup", {
        method: "POST",
        body: JSON.stringify(body),
      }),

    login: (body: {
      email: string;
      password: string;
    }): Promise<LoginResponse> =>
      request<LoginResponse>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },

  issues: {
    getAll: (filters?: IssueFilters): Promise<Issue[]> => {
      const qs = new URLSearchParams();
      if (filters?.sort) qs.set("sort", filters.sort);
      if (filters?.type) qs.set("type", filters.type);
      if (filters?.status) qs.set("status", filters.status);
      const query = qs.toString();
      return request<Issue[]>(`/api/issues${query ? `?${query}` : ""}`);
    },

    getById: (id: string | number): Promise<Issue> =>
      request<Issue>(`/api/issues/${id}`),

    create: (body: CreateIssuePayload): Promise<Issue> =>
      request<Issue>("/api/issues", {
        method: "POST",
        body: JSON.stringify(body),
      }),

    update: (id: string | number, body: UpdateIssuePayload): Promise<Issue> =>
      request<Issue>(`/api/issues/${id}`, {
        method: "PATCH",
        body: JSON.stringify(body),
      }),

    delete: (id: string | number): Promise<null> =>
      request<null>(`/api/issues/${id}`, { method: "DELETE" }),
  },
};
