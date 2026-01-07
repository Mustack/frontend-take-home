import { Flex, Button } from '@/theme';
import styles from './PaginationControls.module.css';

interface PaginationControlsProps {
  hasPrev: boolean;
  hasNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export function PaginationControls({
  hasPrev,
  hasNext,
  onPrevious,
  onNext,
}: PaginationControlsProps) {
  return (
    <Flex justify="end" gap="2">
      <Button
        className={`${styles.paginationButton} ${
          hasPrev ? styles.active : ''
        }`}
        size="1"
        color="gray"
        variant={hasPrev ? 'outline' : 'soft'}
        highContrast={hasPrev}
        disabled={!hasPrev}
        onClick={onPrevious}
      >
        Previous
      </Button>
      <Button
        className={`${styles.paginationButton} ${
          hasNext ? styles.active : ''
        }`}
        size="1"
        color="gray"
        variant={hasNext ? 'outline' : 'soft'}
        highContrast={hasNext}
        disabled={!hasNext}
        onClick={onNext}
      >
        Next
      </Button>
    </Flex>
  );
}

