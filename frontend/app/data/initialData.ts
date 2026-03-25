import { BoardState } from "@/app/types/kanban";

export const initialBoard: BoardState = [
  {
    id: "col-1",
    title: "Backlog",
    cards: [
      {
        id: "card-1",
        title: "Set up CI/CD pipeline",
        details:
          "Configure GitHub Actions for automated testing and deployment to staging and production environments.",
      },
      {
        id: "card-2",
        title: "Define API contracts",
        details:
          "Document REST endpoints and request/response schemas for the backend team to implement.",
      },
      {
        id: "card-3",
        title: "Accessibility audit",
        details:
          "Run WCAG 2.1 AA audit across all pages and create a prioritized list of fixes.",
      },
    ],
  },
  {
    id: "col-2",
    title: "To Do",
    cards: [
      {
        id: "card-4",
        title: "Design system tokens",
        details:
          "Extract color, spacing, and typography tokens from Figma and add them to the Tailwind config.",
      },
      {
        id: "card-5",
        title: "User onboarding flow",
        details:
          "Build the multi-step onboarding wizard including profile setup and preference selection.",
      },
    ],
  },
  {
    id: "col-3",
    title: "In Progress",
    cards: [
      {
        id: "card-6",
        title: "Kanban board UI",
        details:
          "Implement drag-and-drop columns and cards with inline editing and smooth animations.",
      },
      {
        id: "card-7",
        title: "Authentication module",
        details:
          "Integrate NextAuth with email magic links and Google OAuth provider.",
      },
    ],
  },
  {
    id: "col-4",
    title: "Review",
    cards: [
      {
        id: "card-8",
        title: "Dashboard analytics",
        details:
          "Charts showing sprint velocity, burn-down, and team throughput over the last 30 days.",
      },
      {
        id: "card-9",
        title: "Notification system",
        details:
          "In-app toast notifications for card assignments, due date reminders, and mentions.",
      },
    ],
  },
  {
    id: "col-5",
    title: "Done",
    cards: [
      {
        id: "card-10",
        title: "Project scaffolding",
        details:
          "Initialized Next.js app with TypeScript, Tailwind CSS, ESLint, and folder structure.",
      },
      {
        id: "card-11",
        title: "Database schema",
        details:
          "Designed and migrated initial Postgres schema for users, projects, boards, and cards.",
      },
    ],
  },
];
