import type { FC } from "react";
import { Button } from "@heroui/react/button";
import { useAtomValue } from "jotai";
import { darkModeAtom } from "#/store";
import clsx from "clsx";

interface LetterFilterProps {
  value: string;
  onLetterSelect: (letter: string) => void;
}

const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
];

const LetterFilter: FC<LetterFilterProps> = ({ value, onLetterSelect }) => {
  const darkMode = useAtomValue(darkModeAtom);
  return (
    <div className={"flex flex-col items-center w-full px-4"}>
      <p className={clsx("mb-3 text-sm font-medium", darkMode ? "text-white" : "text-neutral-700")}>
        Filter By First Letter
      </p>
      <div
        className={
          "flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-4xl"
        }
      >
        {letters.map((letter, index) => {
          const isSelected = letter === value;
          return (
            <Button
              isIconOnly
              size="sm"
              key={index}
              aria-label={`Filter by letter ${letter}`}
              onPress={() => onLetterSelect(letter)}
              variant={isSelected ? undefined : "outline"}
              className={clsx(
                "min-w-8 h-8 font-semibold transition-colors",
                darkMode && !isSelected && "border-white/30 text-white hover:bg-white/10",
              )}
            >
              {letter}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default LetterFilter;
