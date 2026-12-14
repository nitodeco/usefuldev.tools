import { GradientTool } from '@/components/pages/DeveloperTools/GradientTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'gradient' });

export default function GradientPage() {
  return <GradientTool />;
}
