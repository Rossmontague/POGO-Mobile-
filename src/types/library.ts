/* ── Library Module — TypeScript Interfaces ───────────────────────────────
   Maps directly to the ASP.NET Core entity model and API response DTOs.
   Section 7.2 of LIBRARY_DESIGN_BRIEF.md.
──────────────────────────────────────────────────────────────────────────── */

export type ResourceType = "book" | "ebook" | "audiobook" | "periodical" | "dvd" | "other";
export type CopyStatus = "available" | "on_loan" | "reserved" | "lost" | "withdrawn" | "damaged";
export type LoanStatus = "active" | "returned" | "overdue";
export type ReservationStatus = "pending" | "ready" | "collected" | "cancelled";
export type ChallengeStatus = "not_started" | "in_progress" | "completed";
export type PurchaseRequestStatus = "pending" | "approved" | "ordered" | "received" | "rejected";

export interface LibraryResource {
  id: number;
  isbn: string;
  title: string;
  author: string;
  publisher: string;
  publishedYear: number;
  genre: string;
  type: ResourceType;
  deweyCode?: string;
  synopsis?: string;
  coverUrl?: string;
  ageRange?: string;
  lexileScore?: number;
  totalCopies: number;
  availableCopies: number;
  averageRating?: number;
  reviewCount: number;
  timesLoaned: number;
}

export interface LibraryResourceCopy {
  id: number;
  resourceId: number;
  accessionNumber: string;
  barcode?: string;
  shelfLocation?: string;
  condition: "new" | "good" | "fair" | "poor";
  status: CopyStatus;
  acquiredDate?: string;
}

export interface LibraryLoan {
  id: number;
  resourceId: number;
  copyId: number;
  pupilId: number;
  pupilName: string;
  pupilClass?: string;
  bookTitle: string;
  bookAuthor: string;
  coverUrl?: string;
  issuedDate: string;
  dueDate: string;
  returnedDate?: string;
  status: LoanStatus;
  renewalCount: number;
}

export interface LibraryReservation {
  id: number;
  resourceId: number;
  pupilId: number;
  pupilName: string;
  bookTitle: string;
  reservedDate: string;
  readyDate?: string;
  status: ReservationStatus;
}

export interface LibraryReview {
  id: number;
  resourceId: number;
  pupilId: number;
  pupilName: string;
  pupilInitials: string;
  rating: number; // 1–5
  reviewText?: string;
  createdAt: string;
  approved: boolean;
}

export interface LibraryReadingListItem {
  resourceId: number;
  title: string;
  author: string;
  coverUrl?: string;
  addedAt: string;
}

export interface LibraryReadingList {
  id: number;
  name: string;
  description?: string;
  createdByName: string;
  targetYear?: string;
  targetClass?: string;
  items: LibraryReadingListItem[];
  createdAt: string;
}

export interface LibraryChallengeBook {
  resourceId: number;
  title: string;
  author: string;
  coverUrl?: string;
  completed: boolean;
  completedDate?: string;
}

export interface LibraryChallenge {
  id: number;
  name: string;
  description: string;
  targetBooks: number;
  booksCompleted: number;
  status: ChallengeStatus;
  startDate: string;
  endDate: string;
  books: LibraryChallengeBook[];
  meritReward?: number; // merit points awarded on completion
}

export interface LibraryPurchaseRequest {
  id: number;
  requestedByName: string;
  title: string;
  author: string;
  isbn?: string;
  reason?: string;
  estimatedCost?: number;
  status: PurchaseRequestStatus;
  requestedDate: string;
  approvedDate?: string;
}

/* ── Dashboard / summary types ─────────────────────────────────────────── */

export interface LibraryDashboardStats {
  issuedToday: number;
  returnedToday: number;
  overdue: number;
  activeReservations: number;
  totalResources: number;
  totalCopies: number;
  pendingReviews: number;
  pendingPurchaseRequests: number;
}

export interface LibraryTopReader {
  pupilId: number;
  pupilName: string;
  pupilInitials: string;
  color: string;
  booksThisTerm: number;
  currentClass?: string;
}

/* ── API request types ─────────────────────────────────────────────────── */

export interface IssueLoanRequest {
  copyBarcode: string;
  pupilId: number;
  dueDate?: string; // defaults to school loan period
}

export interface ReturnLoanRequest {
  loanId: number;
  condition?: LibraryResourceCopy["condition"];
}

export interface CreateReviewRequest {
  resourceId: number;
  rating: number;
  reviewText?: string;
}

export interface AddPurchaseRequestBody {
  title: string;
  author: string;
  isbn?: string;
  reason?: string;
  estimatedCost?: number;
}
