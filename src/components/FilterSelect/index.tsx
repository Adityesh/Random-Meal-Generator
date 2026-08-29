import type { ComponentProps, FC } from "react";
import { Select } from "@heroui/react/select";
import { Label } from "@heroui/react/label";
import { ListBox } from "@heroui/react/list-box";
import { Virtualizer, ListLayout, type Key } from "@heroui/react/rac";
import type { SelectOptionType } from "#/utils";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";
import clsx from "clsx";

interface FilterSelectProps {
  label?: string;
  selectProps?: ComponentProps<typeof Select>;
  options: SelectOptionType[];
  onOptionChange: (value: Key | Key[] | null) => void;
  value: Key | Key[] | null;
}

const FilterSelect: FC<FilterSelectProps> = ({
  label,
  selectProps,
  options,
  onOptionChange,
  value,
}) => {
  const darkMode = useAtomValue(darkModeAtom);
  return (
    <Select
      {...selectProps}
      className={clsx(selectProps?.className, darkMode && "dark")}
      onChange={onOptionChange}
      value={value}
    >
      {label && <Label>{label}</Label>}

      <Select.Trigger aria-label={label || "Filter select"}>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>

      <Select.Popover className={clsx("w-(--trigger-width) min-w-48 max-w-sm", darkMode && "dark")}>
        {/* 1. Wrap the ListBox in the new Virtualizer component */}
        <Virtualizer
          layout={ListLayout}
          // 2. You must define a fixed height for the virtual window to work
          layoutOptions={{
            // 3. Define the approximate height of each item in pixels
            rowHeight: 40,
          }}
        >
          {/* 4. Pass options to the 'items' prop of ListBox */}
          <ListBox
            items={options}
            className={clsx(
              "h-100 w-full overflow-y-auto",
              darkMode && "dark text-white",
            )}
          >
            {/* 5. Use the render function pattern for the items */}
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
      </Select.Popover>
    </Select>
  );
};

export default FilterSelect;
