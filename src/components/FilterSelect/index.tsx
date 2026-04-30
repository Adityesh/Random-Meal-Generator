import type { ComponentProps, FC } from "react";
import {
  type Key,
  Label,
  ListBox,
  Select,
  Virtualizer,
  ListLayout,
} from "@heroui/react";
import type { SelectOptionType } from "#/utils";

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
  return (
    <Select {...selectProps} onChange={onOptionChange} value={value}>
      {label && <Label>{label}</Label>}

      <Select.Trigger>
        <Select.Value />
        <Select.Indicator />
      </Select.Trigger>

      <Select.Popover className={"w-42"}>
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
          <ListBox items={options} className="h-100 w-full overflow-y-auto">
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
