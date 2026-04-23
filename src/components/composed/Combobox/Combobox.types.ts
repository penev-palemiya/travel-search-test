import type { ReactNode } from 'react';

export type ComboboxOption = {
  value: string;
  label: string;
};

export type ComboboxProps<TOption extends ComboboxOption> = {
  options: TOption[];
  value: string;
  selectedOption: TOption | null;
  placeholder?: string;
  emptyText?: string;
  loadingText?: string;
  disabled?: boolean;
  invalid?: boolean;
  isLoading?: boolean;
  onChange: (value: string) => void;
  onSelect: (option: TOption) => void;
  getOptionKey?: (option: TOption) => string;
  renderOption?: (
    option: TOption,
    state: {
      isActive: boolean;
      isSelected: boolean;
    },
  ) => ReactNode;
};
