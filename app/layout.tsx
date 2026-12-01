import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MISSION LLB | Calicut University First Semester Law Study System",
  description: "A personal law learning and examination system for the Calicut University 3-Year LL.B. First Semester, with subject notes, case briefs, PYQs, quizzes and study progress.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}