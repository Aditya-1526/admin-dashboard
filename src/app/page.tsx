import { redirect } from 'next/navigation';

// The root URL just bounces users to the dashboard.
// The dashboard is protected, so unauthenticated users will be sent to /login.
export default function Home() {
  redirect('/dashboard');
}
