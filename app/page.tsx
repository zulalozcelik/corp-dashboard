import { StaffCard } from '@/components/StaffCard';
import { ThemeToggle } from '@/components/theme-toggle';
import { config } from '@/config';
import { staffList } from '@/types/staff';

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="border-b p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold">{config.appName}</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">{staffList.length} members</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {staffList.map((member) => (
            <StaffCard key={member.id} staff={member} />
          ))}
        </div>
      </main>
    </div>
  );
}