import { atomWithStorage } from "jotai/utils";
import { atom } from "jotai";
import type { Key } from "@heroui/react/rac";
import type { MealFilterType } from "#/api/mealDb.ts";

export const darkModeAtom = atomWithStorage("darkMode", false);

export interface SearchFiltersAtomType {
  search: string;
  area: Key | null;
  category: Key | null;
  ingredient: Key | null;
  letter: string;
}

export const defaultSearchFiltersValue: SearchFiltersAtomType = {
  search: "",
  area: null,
  category: null,
  ingredient: null,
  letter: "",
};

export const searchFiltersAtom = atom<SearchFiltersAtomType>(
  defaultSearchFiltersValue,
);

export const mealFilterTypeAtom = atom<MealFilterType | null>(null);
