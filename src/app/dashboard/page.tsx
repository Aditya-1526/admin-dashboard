import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import DashboardHome from '@/components/layout/DashboardHome';

export const metadata = { title: 'Dashboard – Help Study Abroad' };

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  return <DashboardHome userName={session?.user?.name ?? 'Admin'} />;
}
