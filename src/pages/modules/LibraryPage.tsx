import React, { useState } from "react";
import styled, { keyframes, css } from "styled-components";
import AppHeader from "../../components/AppHeader";
import { useUser, isStaff, canManageSettings } from "../../context/UserContext";
import type {
  LibraryLoan,
  LibraryChallenge,
  LibraryResource,
  LibraryTopReader,
  LibraryPurchaseRequest,
  LibraryReview,
} from "../../types/library";

/* ── Animations ────────────────────────────────────────────────────────── */
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
`;

/* ── Layout ────────────────────────────────────────────────────────────── */
const Scroll = styled.div`flex: 1; overflow-y: auto; -webkit-overflow-scrolling: touch;`;
const Pad = styled.div`padding: 16px;`;

/* ── Tab row ───────────────────────────────────────────────────────────── */
const TabRow = styled.div`
  display: flex; gap: 6px; margin-bottom: 14px;
  background: rgba(255,255,255,.45);
  backdrop-filter: blur(8px);
  border-radius: 14px; padding: 4px;
`;
const TabBtn = styled.button<{ $active: boolean; $accent?: string }>`
  flex: 1; padding: 9px 6px; border-radius: 10px; border: none;
  background: ${(p) => (p.$active ? (p.$accent ?? "#0d7377") : "transparent")};
  color: ${(p) => (p.$active ? "#fff" : "#6b7280")};
  font-size: 11px; font-weight: 700; cursor: pointer; font-family: inherit;
  transition: all 0.2s; white-space: nowrap;
  ${(p) => p.$active && css`box-shadow: 0 3px 12px ${p.$accent ?? "#0d7377"}40;`}
`;

/* ── Stats row ─────────────────────────────────────────────────────────── */
const StatsRow = styled.div`display: flex; gap: 10px; margin-bottom: 16px;`;
const Stat = styled.div<{ $accent: string }>`
  flex: 1; background: rgba(255,255,255,.75); backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.5); border-radius: 18px;
  padding: 14px 10px; text-align: center; position: relative; overflow: hidden;
  &::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, ${(p) => p.$accent}, ${(p) => p.$accent}88); }
`;
const StatNum = styled.div`font-size: 22px; font-weight: 800; color: #0d0d1a;`;
const StatLbl = styled.div`font-size: 9px; color: #b0b4c0; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; margin-top: 2px;`;

/* ── Cards ─────────────────────────────────────────────────────────────── */
const Card = styled.div`
  background: rgba(255,255,255,.82); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.55); border-radius: 16px;
  padding: 14px 16px; margin-bottom: 10px; display: flex;
  align-items: center; gap: 12px;
  animation: ${fadeUp} 0.3s ease both;
`;
const Cover = styled.img`
  width: 44px; height: 60px; border-radius: 6px; object-fit: cover;
  flex-shrink: 0; background: #f3f4f6;
`;
const CoverPlaceholder = styled.div<{ $bg?: string }>`
  width: 44px; height: 60px; border-radius: 6px; flex-shrink: 0;
  background: ${(p) => p.$bg ?? "#e5e7eb"};
  display: flex; align-items: center; justify-content: center;
  font-size: 18px;
`;
const CardBody = styled.div`flex: 1; min-width: 0;`;
const CardTitle = styled.div`font-size: 13px; font-weight: 700; color: #0d0d1a; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`;
const CardSub = styled.div`font-size: 11px; color: #6b7280; margin-top: 2px; font-weight: 500;`;
const CardRight = styled.div`display: flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0;`;

/* ── Pill badges ───────────────────────────────────────────────────────── */
const Pill = styled.span<{ $color: string; $bg: string }>`
  padding: 3px 9px; border-radius: 999px; font-size: 10px; font-weight: 700;
  color: ${(p) => p.$color}; background: ${(p) => p.$bg};
`;

const OverduePill = () => <Pill $color="#dc2626" $bg="#fef2f2">Overdue</Pill>;
const ActivePill = () => <Pill $color="#16a34a" $bg="#f0fdf4">Active</Pill>;
const ReadyPill  = () => <Pill $color="#2563eb" $bg="#eff6ff">Ready</Pill>;

/* ── Section header ────────────────────────────────────────────────────── */
const SectionHdr = styled.div`
  font-size: 11px; font-weight: 800; text-transform: uppercase;
  letter-spacing: .08em; color: #9ca3af; margin: 16px 0 8px;
`;

/* ── Alert banner ──────────────────────────────────────────────────────── */
const Alert = styled.div<{ $type: "warn" | "info" | "success" }>`
  border-radius: 12px; padding: 12px 14px; margin-bottom: 10px;
  display: flex; align-items: center; gap: 10px; font-size: 13px; font-weight: 600;
  ${(p) => p.$type === "warn" && css`background: #fef3c7; color: #92400e;`}
  ${(p) => p.$type === "info" && css`background: #eff6ff; color: #1d4ed8;`}
  ${(p) => p.$type === "success" && css`background: #f0fdf4; color: #166534;`}
`;

/* ── Progress bar ──────────────────────────────────────────────────────── */
const ProgressWrap = styled.div`background: #f3f4f6; border-radius: 999px; height: 6px; margin-top: 6px;`;
const ProgressBar = styled.div<{ $pct: number; $color: string }>`
  height: 6px; border-radius: 999px;
  width: ${(p) => Math.min(p.$pct, 100)}%;
  background: ${(p) => p.$color};
  transition: width .4s ease;
`;

/* ── Leaderboard row ───────────────────────────────────────────────────── */
const LeaderRow = styled.div<{ $rank: number }>`
  background: rgba(255,255,255,.82); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.55); border-radius: 16px;
  padding: 12px 14px; margin-bottom: 8px;
  display: flex; align-items: center; gap: 12px;
  animation: ${fadeUp} 0.3s ease both;
  ${(p) => p.$rank === 1 && "border: 1.5px solid #fbbf24;"}
`;
const RankBadge = styled.div<{ $rank: number }>`
  width: 26px; height: 26px; border-radius: 8px; flex-shrink: 0;
  display: flex; align-items: center; justify-content: center;
  font-weight: 800; font-size: 12px;
  ${(p) => p.$rank === 1 && "background: #fef3c7; color: #d97706;"}
  ${(p) => p.$rank === 2 && "background: #f3f4f6; color: #6b7280;"}
  ${(p) => p.$rank === 3 && "background: #fed7aa; color: #c2410c;"}
  ${(p) => p.$rank > 3  && "background: #f9fafb; color: #d1d5db;"}
`;
const Avi = styled.div<{ $bg: string }>`
  width: 36px; height: 36px; border-radius: 11px; flex-shrink: 0;
  background: ${(p) => p.$bg}; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-weight: 700; font-size: 12px;
  box-shadow: 0 2px 8px ${(p) => p.$bg}30;
`;

/* ── Search bar ────────────────────────────────────────────────────────── */
const SearchWrap = styled.div`position: relative; margin-bottom: 14px;`;
const SearchInput = styled.input`
  width: 100%; padding: 11px 16px 11px 38px; border-radius: 12px;
  border: 1.5px solid rgba(255,255,255,.6); background: rgba(255,255,255,.75);
  backdrop-filter: blur(8px); font-size: 14px; font-family: inherit; color: #111;
  outline: none;
  &:focus { border-color: #0d7377; }
`;
const SearchIcon = styled.span`
  position: absolute; left: 12px; top: 50%; transform: translateY(-50%);
  font-size: 16px; pointer-events: none;
`;

/* ── Book grid ─────────────────────────────────────────────────────────── */
const BookGrid = styled.div`display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 14px;`;
const BookTile = styled.div`
  background: rgba(255,255,255,.82); backdrop-filter: blur(8px);
  border: 1px solid rgba(255,255,255,.55); border-radius: 14px;
  overflow: hidden; cursor: pointer;
  animation: ${fadeUp} 0.3s ease both;
  &:active { opacity: 0.85; }
`;
const BookCover = styled.img`width: 100%; aspect-ratio: 2/3; object-fit: cover; background: #f3f4f6;`;
const BookInfo = styled.div`padding: 8px 10px;`;
const BookTitle = styled.div`font-size: 12px; font-weight: 700; color: #0d0d1a; line-height: 1.3;`;
const BookAuthor = styled.div`font-size: 10px; color: #6b7280; margin-top: 2px;`;
const BookAvail = styled.div<{ $avail: boolean }>`
  font-size: 9px; font-weight: 700; margin-top: 4px;
  color: ${(p) => (p.$avail ? "#16a34a" : "#dc2626")};
`;

/* ── FAB ───────────────────────────────────────────────────────────────── */
const Fab = styled.button<{ $color?: string }>`
  position: fixed; bottom: 80px; right: 16px;
  width: 52px; height: 52px; border-radius: 16px; border: none;
  background: ${(p) => p.$color ?? "#0d7377"};
  color: #fff; font-size: 26px;
  box-shadow: 0 6px 20px ${(p) => p.$color ?? "#0d7377"}50;
  display: flex; align-items: center; justify-content: center; cursor: pointer;
  z-index: 10;
  &:active { transform: scale(0.94); }
`;

/* ── Empty state ───────────────────────────────────────────────────────── */
const Empty = styled.div`
  text-align: center; padding: 40px 20px;
  color: #9ca3af; font-size: 13px; font-weight: 500;
`;

/* ════════════════════════════════════════════════════════════════════════
   DEMO DATA
   Replace with libraryService calls once the API is live.
════════════════════════════════════════════════════════════════════════ */

const DEMO_LOANS: LibraryLoan[] = [
  {
    id: 1, resourceId: 1, copyId: 4, pupilId: 101,
    pupilName: "Emily Jones", pupilClass: "Class 4",
    bookTitle: "Harry Potter and the Philosopher's Stone",
    bookAuthor: "J.K. Rowling",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780747532743-M.jpg",
    issuedDate: "2026-03-18", dueDate: "2026-04-01",
    status: "overdue", renewalCount: 0,
  },
  {
    id: 2, resourceId: 2, copyId: 7, pupilId: 101,
    pupilName: "Emily Jones", pupilClass: "Class 4",
    bookTitle: "Matilda",
    bookAuthor: "Roald Dahl",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780140328721-M.jpg",
    issuedDate: "2026-03-22", dueDate: "2026-04-05",
    status: "active", renewalCount: 0,
  },
];

const DEMO_CHALLENGES: LibraryChallenge[] = [
  {
    id: 1, name: "Spring Reading Challenge",
    description: "Read 5 books before the Easter holidays",
    targetBooks: 5, booksCompleted: 3,
    status: "in_progress",
    startDate: "2026-03-01", endDate: "2026-04-11",
    books: [], meritReward: 10,
  },
  {
    id: 2, name: "Genre Explorer",
    description: "Read one book from 6 different genres",
    targetBooks: 6, booksCompleted: 6,
    status: "completed",
    startDate: "2026-01-06", endDate: "2026-03-28",
    books: [], meritReward: 15,
  },
];

const DEMO_CATALOGUE: LibraryResource[] = [
  { id: 1, isbn: "9780747532743", title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", publisher: "Bloomsbury", publishedYear: 1997, genre: "Fantasy", type: "book", totalCopies: 5, availableCopies: 2, averageRating: 4.9, reviewCount: 12, timesLoaned: 87 },
  { id: 2, isbn: "9780140328721", title: "Matilda", author: "Roald Dahl", publisher: "Puffin", publishedYear: 1988, genre: "Children's Fiction", type: "book", totalCopies: 4, availableCopies: 1, averageRating: 4.8, reviewCount: 9, timesLoaned: 74 },
  { id: 3, isbn: "9780007525508", title: "The Hunger Games", author: "Suzanne Collins", publisher: "Scholastic", publishedYear: 2008, genre: "Dystopian", type: "book", totalCopies: 3, availableCopies: 0, averageRating: 4.7, reviewCount: 8, timesLoaned: 65 },
  { id: 4, isbn: "9780141325507", title: "The Lion, the Witch and the Wardrobe", author: "C.S. Lewis", publisher: "HarperCollins", publishedYear: 1950, genre: "Fantasy", type: "book", totalCopies: 3, availableCopies: 3, averageRating: 4.8, reviewCount: 11, timesLoaned: 59 },
  { id: 5, isbn: "9780141311302", title: "Charlie and the Chocolate Factory", author: "Roald Dahl", publisher: "Puffin", publishedYear: 1964, genre: "Children's Fiction", type: "book", totalCopies: 4, availableCopies: 2, averageRating: 4.6, reviewCount: 7, timesLoaned: 53 },
  { id: 6, isbn: "9780330301589", title: "His Dark Materials: Northern Lights", author: "Philip Pullman", publisher: "Scholastic", publishedYear: 1995, genre: "Fantasy", type: "book", totalCopies: 2, availableCopies: 1, averageRating: 4.7, reviewCount: 6, timesLoaned: 48 },
];

const DEMO_TOP_READERS: LibraryTopReader[] = [
  { pupilId: 201, pupilName: "Sophie Roberts", pupilInitials: "SR", color: "#e74c8b", booksThisTerm: 12, currentClass: "Class 5" },
  { pupilId: 202, pupilName: "Liam Harris",    pupilInitials: "LH", color: "#8b5cf6", booksThisTerm: 10, currentClass: "Class 4" },
  { pupilId: 203, pupilName: "Emily Jones",    pupilInitials: "EJ", color: "#00b5ad", booksThisTerm: 9,  currentClass: "Class 4" },
  { pupilId: 204, pupilName: "Mia King",       pupilInitials: "MK", color: "#22c55e", booksThisTerm: 8,  currentClass: "Class 6" },
  { pupilId: 205, pupilName: "Tom Williams",   pupilInitials: "TW", color: "#f97316", booksThisTerm: 7,  currentClass: "Class 3" },
];

const DEMO_PURCHASE_REQUESTS: LibraryPurchaseRequest[] = [
  { id: 1, requestedByName: "Sarah Mitchell", title: "Tilly and the Map of Stories", author: "Anna James", isbn: "9780008275778", reason: "Popular author request", estimatedCost: 7.99, status: "pending", requestedDate: "2026-03-25" },
  { id: 2, requestedByName: "Lisa Chen",      title: "The Boy at the Back of the Class", author: "Onjali Q. Raúf", isbn: "9781510105799", reason: "Diversity and inclusion reading", estimatedCost: 6.99, status: "approved", requestedDate: "2026-03-20", approvedDate: "2026-03-22" },
];

const DEMO_PENDING_REVIEWS: LibraryReview[] = [
  { id: 1, resourceId: 1, pupilId: 101, pupilName: "Emily Jones", pupilInitials: "EJ", rating: 5, reviewText: "Absolutely magical! I couldn't put it down.", createdAt: "2026-03-28", approved: false },
  { id: 2, resourceId: 2, pupilId: 203, pupilName: "Sophie Roberts", pupilInitials: "SR", rating: 5, reviewText: "Matilda is so clever and brave!", createdAt: "2026-03-27", approved: false },
];

/* ════════════════════════════════════════════════════════════════════════
   PUPIL VIEW
════════════════════════════════════════════════════════════════════════ */

function PupilLibrary() {
  const [tab, setTab] = useState<"loans" | "discover" | "challenges">("loans");

  const overdueCount = DEMO_LOANS.filter((l) => l.status === "overdue").length;

  return (
    <>
      <AppHeader title="Library" showBack />
      <Scroll>
        <Pad>
          <StatsRow>
            <Stat $accent="#0d7377">
              <StatNum>{DEMO_LOANS.length}</StatNum>
              <StatLbl>On Loan</StatLbl>
            </Stat>
            <Stat $accent="#dc2626">
              <StatNum>{overdueCount}</StatNum>
              <StatLbl>Overdue</StatLbl>
            </Stat>
            <Stat $accent="#f97316">
              <StatNum>{DEMO_CHALLENGES.filter((c) => c.status === "in_progress").length}</StatNum>
              <StatLbl>Challenges</StatLbl>
            </Stat>
          </StatsRow>

          <TabRow>
            <TabBtn $active={tab === "loans"} onClick={() => setTab("loans")}>My Loans</TabBtn>
            <TabBtn $active={tab === "discover"} onClick={() => setTab("discover")}>Discover</TabBtn>
            <TabBtn $active={tab === "challenges"} onClick={() => setTab("challenges")}>Challenges</TabBtn>
          </TabRow>

          {tab === "loans" && (
            <>
              {overdueCount > 0 && (
                <Alert $type="warn">⚠️ You have {overdueCount} overdue book{overdueCount > 1 ? "s" : ""}. Please return soon.</Alert>
              )}
              {DEMO_LOANS.length === 0 ? (
                <Empty>📚 No books currently on loan</Empty>
              ) : (
                DEMO_LOANS.map((loan, i) => (
                  <Card key={loan.id} style={{ animationDelay: `${i * 0.06}s` }}>
                    {loan.coverUrl ? (
                      <Cover src={loan.coverUrl} alt={loan.bookTitle} />
                    ) : (
                      <CoverPlaceholder>📖</CoverPlaceholder>
                    )}
                    <CardBody>
                      <CardTitle>{loan.bookTitle}</CardTitle>
                      <CardSub>{loan.bookAuthor}</CardSub>
                      <CardSub>Due {loan.dueDate}</CardSub>
                    </CardBody>
                    <CardRight>
                      {loan.status === "overdue" ? <OverduePill /> : <ActivePill />}
                    </CardRight>
                  </Card>
                ))
              )}
            </>
          )}

          {tab === "discover" && (
            <>
              <SearchWrap>
                <SearchIcon>🔍</SearchIcon>
                <SearchInput placeholder="Search by title, author or ISBN…" />
              </SearchWrap>
              <SectionHdr>Popular Right Now</SectionHdr>
              <BookGrid>
                {DEMO_CATALOGUE.map((book, i) => (
                  <BookTile key={book.id} style={{ animationDelay: `${i * 0.05}s` }}>
                    <BookCover
                      src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
                      alt={book.title}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <BookInfo>
                      <BookTitle>{book.title}</BookTitle>
                      <BookAuthor>{book.author}</BookAuthor>
                      <BookAvail $avail={book.availableCopies > 0}>
                        {book.availableCopies > 0 ? `${book.availableCopies} available` : "All on loan"}
                      </BookAvail>
                    </BookInfo>
                  </BookTile>
                ))}
              </BookGrid>
            </>
          )}

          {tab === "challenges" && (
            <>
              {DEMO_CHALLENGES.map((ch, i) => {
                const pct = Math.round((ch.booksCompleted / ch.targetBooks) * 100);
                return (
                  <Card key={ch.id} style={{ animationDelay: `${i * 0.06}s`, flexDirection: "column", alignItems: "stretch" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <CardTitle>{ch.name}</CardTitle>
                      {ch.status === "completed"
                        ? <Pill $color="#166534" $bg="#f0fdf4">✓ Done</Pill>
                        : <Pill $color="#1d4ed8" $bg="#eff6ff">In Progress</Pill>
                      }
                    </div>
                    <CardSub style={{ marginTop: 4 }}>{ch.description}</CardSub>
                    <ProgressWrap style={{ marginTop: 10 }}>
                      <ProgressBar $pct={pct} $color={ch.status === "completed" ? "#22c55e" : "#0d7377"} />
                    </ProgressWrap>
                    <CardSub style={{ marginTop: 6 }}>
                      {ch.booksCompleted}/{ch.targetBooks} books · {ch.meritReward} merits on completion
                    </CardSub>
                  </Card>
                );
              })}
            </>
          )}
        </Pad>
      </Scroll>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   PARENT VIEW
════════════════════════════════════════════════════════════════════════ */

function ParentLibrary() {
  const { user } = useUser();
  const childName = user.children?.[0]?.name ?? "Your child";
  const overdueCount = DEMO_LOANS.filter((l) => l.status === "overdue").length;

  return (
    <>
      <AppHeader title="Library" showBack />
      <Scroll>
        <Pad>
          <Alert $type="info" style={{ marginBottom: 14 }}>
            📚 Showing library activity for <strong>{childName}</strong>
          </Alert>

          <StatsRow>
            <Stat $accent="#0d7377">
              <StatNum>{DEMO_LOANS.length}</StatNum>
              <StatLbl>On Loan</StatLbl>
            </Stat>
            <Stat $accent="#dc2626">
              <StatNum>{overdueCount}</StatNum>
              <StatLbl>Overdue</StatLbl>
            </Stat>
            <Stat $accent="#22c55e">
              <StatNum>9</StatNum>
              <StatLbl>This Term</StatLbl>
            </Stat>
          </StatsRow>

          {overdueCount > 0 && (
            <Alert $type="warn">⚠️ {overdueCount} book{overdueCount > 1 ? "s are" : " is"} overdue. Please remind {childName} to return them.</Alert>
          )}

          <SectionHdr>Current Loans</SectionHdr>
          {DEMO_LOANS.map((loan, i) => (
            <Card key={loan.id} style={{ animationDelay: `${i * 0.06}s` }}>
              {loan.coverUrl ? (
                <Cover src={loan.coverUrl} alt={loan.bookTitle} />
              ) : (
                <CoverPlaceholder>📖</CoverPlaceholder>
              )}
              <CardBody>
                <CardTitle>{loan.bookTitle}</CardTitle>
                <CardSub>{loan.bookAuthor}</CardSub>
                <CardSub>Due {loan.dueDate}</CardSub>
              </CardBody>
              <CardRight>
                {loan.status === "overdue" ? <OverduePill /> : <ActivePill />}
              </CardRight>
            </Card>
          ))}

          <SectionHdr>Reading Challenges</SectionHdr>
          {DEMO_CHALLENGES.map((ch, i) => {
            const pct = Math.round((ch.booksCompleted / ch.targetBooks) * 100);
            return (
              <Card key={ch.id} style={{ animationDelay: `${i * 0.06}s`, flexDirection: "column", alignItems: "stretch" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <CardTitle>{ch.name}</CardTitle>
                  {ch.status === "completed"
                    ? <Pill $color="#166534" $bg="#f0fdf4">✓ Done</Pill>
                    : <Pill $color="#1d4ed8" $bg="#eff6ff">In Progress</Pill>
                  }
                </div>
                <ProgressWrap style={{ marginTop: 10 }}>
                  <ProgressBar $pct={pct} $color={ch.status === "completed" ? "#22c55e" : "#0d7377"} />
                </ProgressWrap>
                <CardSub style={{ marginTop: 6 }}>{ch.booksCompleted}/{ch.targetBooks} books completed</CardSub>
              </Card>
            );
          })}
        </Pad>
      </Scroll>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   TEACHER / TA VIEW
════════════════════════════════════════════════════════════════════════ */

function TeacherLibrary() {
  const { user } = useUser();
  const [tab, setTab] = useState<"class" | "lists">("class");
  const className = user.classes?.[0] ?? "Class 4";

  return (
    <>
      <AppHeader title="Library" showBack />
      <Scroll>
        <Pad>
          <StatsRow>
            <Stat $accent="#0d7377">
              <StatNum>18</StatNum>
              <StatLbl>Active Loans</StatLbl>
            </Stat>
            <Stat $accent="#dc2626">
              <StatNum>3</StatNum>
              <StatLbl>Overdue</StatLbl>
            </Stat>
            <Stat $accent="#f97316">
              <StatNum>6</StatNum>
              <StatLbl>Non-Borrowers</StatLbl>
            </Stat>
          </StatsRow>

          <TabRow>
            <TabBtn $active={tab === "class"} onClick={() => setTab("class")}>{className} Loans</TabBtn>
            <TabBtn $active={tab === "lists"} onClick={() => setTab("lists")}>Reading Lists</TabBtn>
          </TabRow>

          {tab === "class" && (
            <>
              <Alert $type="info">Showing active loans for {className}</Alert>
              {DEMO_LOANS.map((loan, i) => (
                <Card key={loan.id} style={{ animationDelay: `${i * 0.06}s` }}>
                  {loan.coverUrl ? (
                    <Cover src={loan.coverUrl} alt={loan.bookTitle} />
                  ) : (
                    <CoverPlaceholder>📖</CoverPlaceholder>
                  )}
                  <CardBody>
                    <CardTitle>{loan.bookTitle}</CardTitle>
                    <CardSub>{loan.pupilName}</CardSub>
                    <CardSub>Due {loan.dueDate}</CardSub>
                  </CardBody>
                  <CardRight>
                    {loan.status === "overdue" ? <OverduePill /> : <ActivePill />}
                  </CardRight>
                </Card>
              ))}
            </>
          )}

          {tab === "lists" && (
            <>
              <Alert $type="info">Create and share reading lists with your class.</Alert>
              <Card style={{ flexDirection: "column", alignItems: "stretch" }}>
                <CardTitle>Summer Term Reads — Class 4</CardTitle>
                <CardSub style={{ marginTop: 4 }}>8 books · Created by Sarah Mitchell</CardSub>
                <CardSub>Targeted at Class 4</CardSub>
              </Card>
              <Card style={{ flexDirection: "column", alignItems: "stretch" }}>
                <CardTitle>Science Week Picks</CardTitle>
                <CardSub style={{ marginTop: 4 }}>5 books · Created by Sarah Mitchell</CardSub>
                <CardSub>All year groups</CardSub>
              </Card>
            </>
          )}
        </Pad>
        <Fab $color="#0d7377">+</Fab>
      </Scroll>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   LIBRARIAN / SUPER VIEW
════════════════════════════════════════════════════════════════════════ */

function LibrarianLibrary() {
  const [tab, setTab] = useState<"dash" | "catalogue" | "circ" | "reports">("dash");

  return (
    <>
      <AppHeader title="Library" showBack />
      <Scroll>
        <Pad>
          <TabRow>
            <TabBtn $active={tab === "dash"}      onClick={() => setTab("dash")}>Dashboard</TabBtn>
            <TabBtn $active={tab === "catalogue"} onClick={() => setTab("catalogue")}>Catalogue</TabBtn>
            <TabBtn $active={tab === "circ"}      onClick={() => setTab("circ")}>Circulation</TabBtn>
            <TabBtn $active={tab === "reports"}   onClick={() => setTab("reports")}>Reports</TabBtn>
          </TabRow>

          {/* ── Dashboard ── */}
          {tab === "dash" && (
            <>
              <StatsRow>
                <Stat $accent="#0d7377"><StatNum>7</StatNum><StatLbl>Issued Today</StatLbl></Stat>
                <Stat $accent="#22c55e"><StatNum>5</StatNum><StatLbl>Returned</StatLbl></Stat>
                <Stat $accent="#dc2626"><StatNum>4</StatNum><StatLbl>Overdue</StatLbl></Stat>
              </StatsRow>
              <StatsRow>
                <Stat $accent="#3b82f6"><StatNum>5</StatNum><StatLbl>Reservations</StatLbl></Stat>
                <Stat $accent="#f97316"><StatNum>{DEMO_PENDING_REVIEWS.length}</StatNum><StatLbl>Reviews</StatLbl></Stat>
                <Stat $accent="#8b5cf6"><StatNum>{DEMO_PURCHASE_REQUESTS.filter(p => p.status === "pending").length}</StatNum><StatLbl>Purchases</StatLbl></Stat>
              </StatsRow>

              {DEMO_PENDING_REVIEWS.length > 0 && (
                <Alert $type="info">
                  📝 {DEMO_PENDING_REVIEWS.length} review{DEMO_PENDING_REVIEWS.length > 1 ? "s" : ""} awaiting approval
                </Alert>
              )}

              <SectionHdr>Top Readers This Term</SectionHdr>
              {DEMO_TOP_READERS.map((r, i) => (
                <LeaderRow key={r.pupilId} $rank={i + 1} style={{ animationDelay: `${i * 0.05}s` }}>
                  <RankBadge $rank={i + 1}>{i + 1}</RankBadge>
                  <Avi $bg={r.color}>{r.pupilInitials}</Avi>
                  <div style={{ flex: 1 }}>
                    <CardTitle>{r.pupilName}</CardTitle>
                    <CardSub>{r.currentClass}</CardSub>
                  </div>
                  <CardTitle>{r.booksThisTerm} books</CardTitle>
                </LeaderRow>
              ))}

              <SectionHdr>Purchase Requests</SectionHdr>
              {DEMO_PURCHASE_REQUESTS.map((pr, i) => (
                <Card key={pr.id} style={{ animationDelay: `${i * 0.06}s` }}>
                  <CoverPlaceholder $bg="#f3f4f6">📦</CoverPlaceholder>
                  <CardBody>
                    <CardTitle>{pr.title}</CardTitle>
                    <CardSub>{pr.author}</CardSub>
                    <CardSub>Requested by {pr.requestedByName}</CardSub>
                  </CardBody>
                  <CardRight>
                    {pr.status === "pending"
                      ? <Pill $color="#92400e" $bg="#fef3c7">Pending</Pill>
                      : <Pill $color="#166534" $bg="#f0fdf4">Approved</Pill>
                    }
                    {pr.estimatedCost && <CardSub>£{pr.estimatedCost.toFixed(2)}</CardSub>}
                  </CardRight>
                </Card>
              ))}
            </>
          )}

          {/* ── Catalogue ── */}
          {tab === "catalogue" && (
            <>
              <SearchWrap>
                <SearchIcon>🔍</SearchIcon>
                <SearchInput placeholder="Search by title, author or ISBN…" />
              </SearchWrap>
              <BookGrid>
                {DEMO_CATALOGUE.map((book, i) => (
                  <BookTile key={book.id} style={{ animationDelay: `${i * 0.05}s` }}>
                    <BookCover
                      src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
                      alt={book.title}
                      onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                    <BookInfo>
                      <BookTitle>{book.title}</BookTitle>
                      <BookAuthor>{book.author}</BookAuthor>
                      <BookAvail $avail={book.availableCopies > 0}>
                        {book.availableCopies}/{book.totalCopies} available
                      </BookAvail>
                    </BookInfo>
                  </BookTile>
                ))}
              </BookGrid>
            </>
          )}

          {/* ── Circulation ── */}
          {tab === "circ" && (
            <>
              <Alert $type="info">Scan a barcode or search to issue or return a book.</Alert>
              <SearchWrap>
                <SearchIcon>📷</SearchIcon>
                <SearchInput placeholder="Scan barcode or enter accession number…" />
              </SearchWrap>
              <SectionHdr>Active Loans</SectionHdr>
              {DEMO_LOANS.map((loan, i) => (
                <Card key={loan.id} style={{ animationDelay: `${i * 0.06}s` }}>
                  {loan.coverUrl ? (
                    <Cover src={loan.coverUrl} alt={loan.bookTitle} />
                  ) : (
                    <CoverPlaceholder>📖</CoverPlaceholder>
                  )}
                  <CardBody>
                    <CardTitle>{loan.bookTitle}</CardTitle>
                    <CardSub>{loan.pupilName} · {loan.pupilClass}</CardSub>
                    <CardSub>Due {loan.dueDate}</CardSub>
                  </CardBody>
                  <CardRight>
                    {loan.status === "overdue" ? <OverduePill /> : <ActivePill />}
                  </CardRight>
                </Card>
              ))}
            </>
          )}

          {/* ── Reports ── */}
          {tab === "reports" && (
            <>
              <SectionHdr>Ofsted-Ready Reports</SectionHdr>
              {[
                { icon: "🏆", label: "Top Readers",       desc: "Most books read this term" },
                { icon: "📈", label: "Most Borrowed",      desc: "Highest circulation titles" },
                { icon: "😴", label: "Never Borrowed",     desc: "Stock that hasn't circulated" },
                { icon: "⚠️", label: "Overdue Report",     desc: "All active overdue loans" },
                { icon: "📊", label: "Usage Summary",      desc: "Loans & returns over time" },
                { icon: "🏫", label: "Class Reading",      desc: "Loans broken down by class" },
                { icon: "👤", label: "Non-Borrowers",      desc: "Pupils with no loans this term" },
                { icon: "💷", label: "Stock Value",        desc: "Catalogue valuation report" },
                { icon: "📋", label: "Inspection Summary", desc: "Ofsted-ready library overview" },
                { icon: "🛒", label: "Purchase History",   desc: "Approved purchases this year" },
              ].map((r, i) => (
                <Card key={r.label} style={{ animationDelay: `${i * 0.04}s` }}>
                  <CoverPlaceholder $bg="#f9fafb" style={{ fontSize: 24, width: 44, height: 44 }}>{r.icon}</CoverPlaceholder>
                  <CardBody>
                    <CardTitle>{r.label}</CardTitle>
                    <CardSub>{r.desc}</CardSub>
                  </CardBody>
                  <span style={{ fontSize: 18, color: "#d1d5db" }}>›</span>
                </Card>
              ))}
            </>
          )}
        </Pad>
        <Fab $color="#0d7377">+</Fab>
      </Scroll>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════════
   ROOT EXPORT — routes to the correct role view
════════════════════════════════════════════════════════════════════════ */

export default function LibraryPage() {
  const { role } = useUser();

  if (role === "pupil")                        return <PupilLibrary />;
  if (role === "parent")                       return <ParentLibrary />;
  if (role === "ta" || role === "teacher")     return <TeacherLibrary />;
  return <LibrarianLibrary />;
}
