import UserDetailClient from '@/components/users/UserDetailClient';

interface UserPageProps {
  params: { id: string };
}

export const metadata = { title: 'User Detail – Help Study Abroad' };

export default function UserPage({ params }: UserPageProps) {
  return <UserDetailClient userId={Number(params.id)} />;
}
