import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LearnRoot — AI-Powered Root Cause Adaptive Learning',
  description:
    'LearnRoot identifies the root cause of a student’s learning difficulty, provides student-friendly micro-lessons, and adaptively guides them to unshakeable mastery.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
