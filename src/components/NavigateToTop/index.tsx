import { Button } from "@heroui/react/button";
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
      variant={"primary"}
      aria-label="Scroll to top"
      onPress={navigateToTop}
      className={`fixed z-50 right-6 bottom-6 shadow-xl transition-all duration-300 ${
        !isAtTop
          ? "opacity-100 pointer-events-auto translate-y-0 scale-100"
          : "opacity-0 pointer-events-none translate-y-4 scale-90"
      }`}
    >
      <TriangleUpFill className="w-5 h-5" />
    </Button>
  );
};

export default NavigateToTop;
