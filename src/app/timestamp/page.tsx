import { TimestampTool } from '@/components/pages/DeveloperTools/TimestampTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'timestamp' });

export default function TimestampPage() {
  return <TimestampTool />;
}
