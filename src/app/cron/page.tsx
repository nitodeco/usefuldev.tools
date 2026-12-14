import { CronTool } from '@/components/pages/DeveloperTools/CronTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'cron' });

export default function CronPage() {
  return <CronTool />;
}
