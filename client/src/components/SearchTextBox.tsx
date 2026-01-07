import { useState, useEffect, useRef } from 'react';
import { TextField } from '@/theme';
import { MagnifyingGlassIcon } from '@radix-ui/react-icons';

interface SearchTextBoxProps {
  placeholder?: string;
  onSearch: (value: string) => void;
}

export function SearchTextBox({
  placeholder = 'Search by name...',
  onSearch,
}: SearchTextBoxProps) {
  const [searchInput, setSearchInput] = useState('');
  const onSearchRef = useRef(onSearch);

  useEffect(() => {
    onSearchRef.current = onSearch;
  }, [onSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchRef.current(searchInput);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  return (
    <TextField.Root
      placeholder={placeholder}
      value={searchInput}
      onChange={handleChange}
    >
      <TextField.Slot>
        <MagnifyingGlassIcon height="16" width="16" />
      </TextField.Slot>
    </TextField.Root>
  );
}
