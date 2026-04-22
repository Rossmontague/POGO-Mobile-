/* ── Library Service — API layer ──────────────────────────────────────────
   All library API calls go through this service.
   Base URL is read from VITE_API_BASE_URL env var.
   External book metadata (Open Library / Google Books) is fetched via the
   .NET backend, which caches results — never called directly from the client.
──────────────────────────────────────────────────────────────────────────── */

import type {
  LibraryResource,
  LibraryLoan,
  LibraryReservation,
  LibraryReview,
  LibraryReadingList,
  LibraryChallenge,
  LibraryPurchaseRequest,
  LibraryDashboardStats,
  LibraryTopReader,
  IssueLoanRequest,
  ReturnLoanRequest,
  CreateReviewRequest,
  AddPurchaseRequestBody,
} from "../types/library";

const BASE = import.meta.env.VITE_API_BASE_URL ?? "/api";

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { Authorization: `Bearer ${localStorage.getItem("pogo_token") ?? ""}` },
  });
  if (!res.ok) throw new Error(`GET ${path} failed: ${res.status}`);
  return res.json();
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("pogo_token") ?? ""}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`POST ${path} failed: ${res.status}`);
  return res.json();
}

async function put<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("pogo_token") ?? ""}`,
    },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`PUT ${path} failed: ${res.status}`);
  return res.json();
}

/* ── Catalogue ─────────────────────────────────────────────────────────── */

export const libraryService = {
  // Catalogue
  searchResources: (query: string, genre?: string, type?: string) =>
    get<LibraryResource[]>(
      `/library/resources?q=${encodeURIComponent(query)}${genre ? `&genre=${genre}` : ""}${type ? `&type=${type}` : ""}`
    ),

  getResource: (id: number) => get<LibraryResource>(`/library/resources/${id}`),

  lookupIsbn: (isbn: string) => get<LibraryResource | null>(`/library/isbn/${isbn}`),

  // Circulation — librarian
  issueBook: (req: IssueLoanRequest) => post<LibraryLoan>("/library/loans/issue", req),

  returnBook: (req: ReturnLoanRequest) => post<LibraryLoan>("/library/loans/return", req),

  renewLoan: (loanId: number) => post<LibraryLoan>(`/library/loans/${loanId}/renew`, {}),

  getActiveLoans: () => get<LibraryLoan[]>("/library/loans?status=active"),

  getOverdueLoans: () => get<LibraryLoan[]>("/library/loans?status=overdue"),

  // Pupil / parent — own loans
  getMyLoans: () => get<LibraryLoan[]>("/library/loans/mine"),

  getChildLoans: (pupilId: number) => get<LibraryLoan[]>(`/library/loans/pupil/${pupilId}`),

  // Reservations
  getReservations: () => get<LibraryReservation[]>("/library/reservations"),

  reserveBook: (resourceId: number) =>
    post<LibraryReservation>("/library/reservations", { resourceId }),

  cancelReservation: (id: number) =>
    post<void>(`/library/reservations/${id}/cancel`, {}),

  // Reviews
  getReviews: (resourceId: number) =>
    get<LibraryReview[]>(`/library/resources/${resourceId}/reviews`),

  getPendingReviews: () => get<LibraryReview[]>("/library/reviews/pending"),

  approveReview: (reviewId: number) =>
    put<LibraryReview>(`/library/reviews/${reviewId}/approve`, {}),

  submitReview: (req: CreateReviewRequest) =>
    post<LibraryReview>("/library/reviews", req),

  // Reading lists
  getReadingLists: () => get<LibraryReadingList[]>("/library/reading-lists"),

  createReadingList: (name: string, description?: string, targetClass?: string) =>
    post<LibraryReadingList>("/library/reading-lists", { name, description, targetClass }),

  addToReadingList: (listId: number, resourceId: number) =>
    post<void>(`/library/reading-lists/${listId}/items`, { resourceId }),

  // Challenges
  getMyChallenges: () => get<LibraryChallenge[]>("/library/challenges/mine"),

  getActiveChallenges: () => get<LibraryChallenge[]>("/library/challenges?status=active"),

  // Purchase requests
  getPurchaseRequests: () => get<LibraryPurchaseRequest[]>("/library/purchase-requests"),

  submitPurchaseRequest: (req: AddPurchaseRequestBody) =>
    post<LibraryPurchaseRequest>("/library/purchase-requests", req),

  approvePurchaseRequest: (id: number) =>
    put<LibraryPurchaseRequest>(`/library/purchase-requests/${id}/approve`, {}),

  // Dashboard stats (librarian/super)
  getDashboardStats: () => get<LibraryDashboardStats>("/library/dashboard/stats"),

  getTopReaders: (limit = 10) =>
    get<LibraryTopReader[]>(`/library/reports/top-readers?limit=${limit}`),

  // Class summary (teacher)
  getClassLoans: (classId: string) =>
    get<LibraryLoan[]>(`/library/loans?class=${encodeURIComponent(classId)}`),
};
