import { Staff } from '@/types/staff';

interface StaffCardProps {
  staff: Staff;
}

export function StaffCard({ staff }: StaffCardProps) {
  const departmentColors = {
    Mobile: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    Design: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    Fullstack: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  };

  return (
    <div className="border rounded p-4 bg-white dark:bg-gray-800">
      <h3 className="font-semibold mb-2">{staff.name}</h3>
      <div className="flex gap-2 text-sm">
        <span className={`px-2 py-1 rounded ${departmentColors[staff.department]}`}>
          {staff.department}
        </span>
        <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-700">
          {staff.zodiac}
        </span>
      </div>
    </div>
  );
}