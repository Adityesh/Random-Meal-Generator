import { type FC, useEffect } from "react";
import type { AREA, CATEGORY, INGREDIENT } from "#/api/types.ts";
import FilterSelect from "#/components/FilterSelect";
import { Button, type Key, Label, SearchField } from "@heroui/react";
import { useAtom, useAtomValue, useSetAtom } from "jotai";
import {
  darkModeAtom,
  defaultSearchFiltersValue,
  mealFilterTypeAtom,
  searchFiltersAtom,
  type SearchFiltersAtomType,
} from "#/store";
import { convertAtomFilterToSearchFilter, getSelectOptions } from "#/utils";
import FilterAutocomplete from "#/components/FilterAutocomplete";
import type { MealFilterType } from "#/api/mealDb.ts";
import LetterFilter from "#/components/LetterFilter";
import useDebounce from "#/hooks/useDebounce.ts";
import clsx from "clsx";

interface SearchFiltersProps {
  categories: CATEGORY[] | undefined;
  areas: AREA[] | undefined;
  ingredients: INGREDIENT[] | undefined;
  onFilterChange: (mealFilterType: MealFilterType | null) => void;
}

const SearchFilters: FC<SearchFiltersProps> = ({
  areas = [],
  categories = [],
  ingredients = [],
  onFilterChange,
}) => {
  const darkMode = useAtomValue(darkModeAtom);
  const [searchFilters, setSearchFilters] = useAtom(searchFiltersAtom);
  const debouncedSearch = useDebounce(searchFilters.search);
  const setMealFilterType = useSetAtom(mealFilterTypeAtom);
  const areaOptions = getSelectOptions<AREA>(areas, "strArea", "strArea");
  const categoryOptions = getSelectOptions<CATEGORY>(
    categories,
    "strCategory",
    "strCategory",
  );

  const ingredientOptions = getSelectOptions<INGREDIENT>(
    ingredients,
    "strIngredient",
    "strIngredient",
  );

  useEffect(() => {
    if (debouncedSearch) {
      onFilterChange(
        convertAtomFilterToSearchFilter(
          "search",
          debouncedSearch.length === 0 ? null : debouncedSearch,
        ),
      );
    }
  }, [debouncedSearch]);

  const handleSearchFilterChange = (
    value: string | Key | Key[] | null,
    type: keyof SearchFiltersAtomType,
    reset?: boolean,
  ) => {
    if (reset) {
      setSearchFilters(defaultSearchFiltersValue);
      setMealFilterType(null);
      return;
    }
    setSearchFilters({
      ...defaultSearchFiltersValue,
      [type]: value,
    });
    // debounced search, filter change triggers api call
    if (type === "search") return;
    onFilterChange(convertAtomFilterToSearchFilter(type, value));
  };

  return (
    <>
      <div
        className={
          "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 px-4"
        }
      >
        <SearchField
          name="search"
          value={searchFilters.search}
          className={clsx(darkMode && "dark")}
          onChange={(value) => handleSearchFilterChange(value, "search")}
        >
          <Label>Search</Label>
          <SearchField.Group>
            <SearchField.SearchIcon />
            <SearchField.Input />
            <SearchField.ClearButton />
          </SearchField.Group>
        </SearchField>
        <FilterSelect
          label={"Area"}
          options={areaOptions}
          onOptionChange={(value) => handleSearchFilterChange(value, "area")}
          value={searchFilters.area}
        />
        <FilterSelect
          label={"Category"}
          options={categoryOptions}
          onOptionChange={(value) =>
            handleSearchFilterChange(value, "category")
          }
          value={searchFilters.category}
        />
        <FilterAutocomplete
          label={"Ingredient"}
          options={ingredientOptions}
          onOptionChange={(value) =>
            handleSearchFilterChange(value, "ingredient")
          }
          value={searchFilters.ingredient}
        />
      </div>
      <div className={"flex flex-col items-center"}>
        <LetterFilter
          value={searchFilters.letter}
          onLetterSelect={(letter) =>
            handleSearchFilterChange(letter, "letter")
          }
        />
        <Button
          variant={darkMode ? "outline" : "ghost"}
          className={clsx("my-4", darkMode && "border-white text-white")}
          onPress={() => handleSearchFilterChange(null, "search", true)}
        >
          Reset Filters
        </Button>
      </div>
    </>
  );
};

export default SearchFilters;
