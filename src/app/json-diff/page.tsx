import { JsonDiffTool } from '@/components/pages/DeveloperTools/JsonDiffTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'json-diff' });

export default function JsonDiffPage() {
  return <JsonDiffTool />;
}
