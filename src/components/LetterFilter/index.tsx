import type { FC } from "react";
import { Button } from "@heroui/react";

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
  return (
    <div className={"flex flex-col items-center"}>
      <p className={"mb-2"}>Filter By First Letter</p>
      <div
        className={
          "grid grid-cols-7 sm:grid-cols-15 md:grid-cols-18 lg:grid-cols-26  gap-2"
        }
      >
        {letters.map((letter, index) => {
          return (
            <Button
              isIconOnly
              key={index}
              onPress={() => onLetterSelect(letter)}
              variant={letter === value ? "outline" : undefined}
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
