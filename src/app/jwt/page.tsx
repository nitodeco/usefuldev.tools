import { JwtTool } from '@/components/pages/DeveloperTools/JwtTool';
import { generatePageMetadata } from '@/lib/metadata';

export const generateMetadata = generatePageMetadata({ page: 'jwt' });

export default function JwtPage() {
  return <JwtTool />;
}
