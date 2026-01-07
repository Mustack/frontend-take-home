import { useState, useEffect, useRef } from 'react';
import { TextField, IconButton } from '@/theme';
import { MagnifyingGlassIcon, Cross2Icon } from '@radix-ui/react-icons';

interface SearchTextBoxProps {
  placeholder: string;
  /**
   * Triggered when the search input changes. Invoked after 300 ms of inactivity
   * thanks to the component's built-in debounce.
   */
  onSearch: (value: string) => void;
}

export function SearchTextBox({ placeholder, onSearch }: SearchTextBoxProps) {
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

  const handleClear = () => {
    setSearchInput('');
    onSearchRef.current('');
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
      {searchInput.length > 0 && (
        <TextField.Slot side="right">
          <IconButton
            type="button"
            variant="ghost"
            color="gray"
            size="1"
            radius="full"
            aria-label="Clear search"
            onClick={handleClear}
          >
            <Cross2Icon height="16" width="16" />
          </IconButton>
        </TextField.Slot>
      )}
    </TextField.Root>
  );
}
