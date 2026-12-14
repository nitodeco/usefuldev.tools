import { PaletteTool } from '@/components/pages/DeveloperTools/PaletteTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'palette' });

export default function PalettePage() {
  return <PaletteTool />;
}
