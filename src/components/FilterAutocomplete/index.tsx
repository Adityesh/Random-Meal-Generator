import type { ComponentProps, FC } from "react";
import {
  Autocomplete,
  type Key,
  Label,
  ListBox,
  ListLayout,
  SearchField,
  useFilter,
  Virtualizer,
} from "@heroui/react";
import type { SelectOptionType } from "#/utils";
import clsx from "clsx";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";

interface FilterAutocompleteProps {
  label?: string;
  autocompleteProps?: ComponentProps<typeof Autocomplete>;
  options: SelectOptionType[];
  onOptionChange: (value: Key | Key[] | null) => void;
  value: Key | Key[] | null;
}

const FilterAutocomplete: FC<FilterAutocompleteProps> = ({
  label,
  autocompleteProps,
  options,
  onOptionChange,
  value,
}) => {
  const darkMode = useAtomValue(darkModeAtom);
  // 1. Initialize the built-in React Aria filter function
  const { contains } = useFilter({ sensitivity: "base" });

  return (
    <Autocomplete
      {...autocompleteProps}
      className={clsx(autocompleteProps?.className, darkMode && "dark")}
      onChange={onOptionChange}
      value={value}
    >
      {label && <Label>{label}</Label>}

      {/* 2. Autocomplete Trigger includes a Clear Button by default */}
      <Autocomplete.Trigger>
        <Autocomplete.Value />
        <Autocomplete.ClearButton />
        <Autocomplete.Indicator />
      </Autocomplete.Trigger>

      <Autocomplete.Popover
        className={clsx("w-[90%] md:w-[45%] lg:w-[25%]", darkMode && "dark")}
      >
        {/* 3. The Filter wrapper connects the SearchField to the ListBox */}
        <Autocomplete.Filter filter={contains}>
          {/* 4. The Search Input Field */}
          <SearchField className={clsx(darkMode && "dark")}>
            <SearchField.Group>
              <SearchField.SearchIcon />
              <SearchField.Input placeholder="Search..." />
            </SearchField.Group>
          </SearchField>

          {/* 5. Virtualizer wraps the ListBox just like in the Select component */}
          <Virtualizer
            layout={ListLayout}
            layoutOptions={{
              rowHeight: 40,
            }}
          >
            <ListBox
              items={options}
              className={clsx(
                "h-100 w-full overflow-y-auto",
                darkMode && "dark text-white",
              )}
            >
              {(option) => (
                <ListBox.Item
                  key={option.id}
                  id={option.id}
                  textValue={option.name}
                >
                  {option.name}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              )}
            </ListBox>
          </Virtualizer>
        </Autocomplete.Filter>
      </Autocomplete.Popover>
    </Autocomplete>
  );
};

export default FilterAutocomplete;
