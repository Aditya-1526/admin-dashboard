import UsersListClient from '@/components/users/UsersListClient';

export const metadata = { title: 'Users – Help Study Abroad' };

// This is a Server Component shell. The actual data fetching and interactivity
// happens in the client component below so we can use Zustand and browser APIs.
export default function UsersPage() {
  return <UsersListClient />;
}
