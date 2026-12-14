import { ContrastTool } from '@/components/pages/DeveloperTools/ContrastTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'contrast' });

export default function ContrastPage() {
  return <ContrastTool />;
}
