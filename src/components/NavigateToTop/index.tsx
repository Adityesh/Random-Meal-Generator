import { Button } from "@heroui/react";
import { TriangleUpFill } from "@gravity-ui/icons";
import { useEffect, useState } from "react";

const NavigateToTop = () => {
  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setIsAtTop(position === 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navigateToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <Button
      isIconOnly
      size={"lg"}
      onPress={navigateToTop}
      className={`sticky z-200 right-5 bottom-5 float-right transition-opacity bg-green-500 ${!isAtTop ? "opacity-100" : "opacity-1"} duration-250`}
    >
      <TriangleUpFill />
    </Button>
  );
};

export default NavigateToTop;
