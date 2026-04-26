import { cn } from '@/lib/utils';
import styles from './Tag.module.css';

interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary';
  className?: string;
}

export default function Tag({ children, variant = 'default', className }: TagProps) {
  return (
    <span className={cn(styles.tag, styles[variant], className)}>
      {children}
    </span>
  );
}
