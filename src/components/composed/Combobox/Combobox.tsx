'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';

import { Icon, Input, Popover } from '@/components/primitives';
import { classNames } from '@/components/primitives/classNames';
import { useClickOutside } from '@/hooks/useClickOutside';

import styles from './Combobox.module.scss';
import type { ComboboxOption, ComboboxProps } from './Combobox.types';

export function Combobox<TOption extends ComboboxOption>({
  options,
  value,
  selectedOption,
  placeholder,
  emptyText = 'No options found.',
  loadingText = 'Loading...',
  disabled,
  invalid,
  isLoading,
  onChange,
  onSelect,
  getOptionKey,
  renderOption,
}: ComboboxProps<TOption>) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const listboxId = useId();
  const activeOptionId = useId();

  const resolvedActiveIndex = useMemo(() => {
    if (!options.length) {
      return -1;
    }

    if (activeIndex >= 0 && activeIndex < options.length) {
      return activeIndex;
    }

    if (!selectedOption) {
      return 0;
    }

    return options.findIndex((option) => option.value === selectedOption.value);
  }, [activeIndex, options, selectedOption]);

  useClickOutside(
    rootRef,
    () => {
      setIsOpen(false);
      setActiveIndex(-1);
    },
    isOpen,
  );

  useEffect(() => {
    if (!isOpen) {
      setActiveIndex(-1);
      return;
    }

    if (!options.length) {
      setActiveIndex(-1);
      return;
    }

    setActiveIndex((currentIndex) => {
      if (currentIndex >= 0 && currentIndex < options.length) {
        return currentIndex;
      }

      if (!selectedOption) {
        return 0;
      }

      const selectedIndex = options.findIndex(
        (option) => option.value === selectedOption.value,
      );

      return selectedIndex >= 0 ? selectedIndex : 0;
    });
  }, [isOpen, options, selectedOption]);

  function handleSelect(option: TOption) {
    onSelect(option);
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleClear() {
    onChange('');
    setIsOpen(true);
    setActiveIndex(options.length ? 0 : -1);
  }

  return (
    <div className={styles.root} ref={rootRef}>
      <Input
        aria-controls={listboxId}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-activedescendant={
          isOpen && resolvedActiveIndex >= 0
            ? `${activeOptionId}-${resolvedActiveIndex}`
            : undefined
        }
        className={classNames(styles.trigger, value && styles.triggerWithClear)}
        disabled={disabled}
        invalid={invalid}
        placeholder={placeholder}
        role="combobox"
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setIsOpen(true);
        }}
        onClick={() => {
          setIsOpen(true);
        }}
        onFocus={() => {
          setIsOpen(true);
        }}
        onKeyDown={(event) => {
          if (disabled) {
            return;
          }

          if (event.key === 'ArrowDown') {
            event.preventDefault();
            setIsOpen(true);
            setActiveIndex((currentIndex) => {
              if (!options.length) {
                return -1;
              }

              if (currentIndex < 0) {
                return 0;
              }

              return Math.min(currentIndex + 1, options.length - 1);
            });
          }

          if (event.key === 'ArrowUp') {
            event.preventDefault();
            setIsOpen(true);
            setActiveIndex((currentIndex) => {
              if (!options.length) {
                return -1;
              }

              if (currentIndex < 0) {
                return options.length - 1;
              }

              return Math.max(currentIndex - 1, 0);
            });
          }

          if (event.key === 'Enter' && isOpen && resolvedActiveIndex >= 0) {
            event.preventDefault();
            handleSelect(options[resolvedActiveIndex]);
          }

          if (event.key === 'Escape') {
            event.preventDefault();
            setIsOpen(false);
            setActiveIndex(-1);
          }
        }}
      />

      {value && !disabled ? (
        <button
          aria-label="Clear input"
          className={styles.clear}
          type="button"
          onMouseDown={(event) => {
            event.preventDefault();
          }}
          onClick={handleClear}
        >
          <Icon name="close" size={16} />
        </button>
      ) : null}

      {isOpen ? (
        <Popover className={styles.panel}>
          {isLoading ? (
            <div className={styles.status}>{loadingText}</div>
          ) : options.length === 0 ? (
            <div className={styles.status}>{emptyText}</div>
          ) : (
            <div className={styles.list} id={listboxId} role="listbox">
              {options.map((option, index) => {
                const optionKey = getOptionKey
                  ? getOptionKey(option)
                  : option.value;
                const isActive = index === resolvedActiveIndex;
                const isSelected = selectedOption?.value === option.value;

                return (
                  <button
                    id={`${activeOptionId}-${index}`}
                    aria-current={isActive || undefined}
                    aria-selected={isSelected}
                    key={optionKey}
                    className={classNames(
                      styles.option,
                      isActive && styles.optionActive,
                      isSelected && styles.optionSelected,
                    )}
                    role="option"
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleSelect(option)}
                  >
                    {renderOption
                      ? renderOption(option, { isActive, isSelected })
                      : option.label}
                  </button>
                );
              })}
            </div>
          )}
        </Popover>
      ) : null}
    </div>
  );
}
