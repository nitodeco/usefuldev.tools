import { Check, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button } from '@/components/atoms/Button';

export type Props = {
  value: string;
  onCopy: () => void;
  copied: boolean;
};

export const CopyButton: React.FC<Props> = ({ value, onCopy, copied }) => {
  const t = useTranslations();

  return (
    <Button
      aria-label={copied ? t('copied') : t('copy')}
      variant='outline'
      size='sm'
      onClick={onCopy}
      disabled={!value}
    >
      {copied ? <Check className='h-4 w-4 text-green-500' /> : <Copy className='h-4 w-4' />}
    </Button>
  );
};
