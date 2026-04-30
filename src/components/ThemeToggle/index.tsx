import {darkModeAtom} from "#/store";
import {useAtom} from 'jotai';
import {Switch} from "@heroui/react";
import {Moon, Sun,} from "@gravity-ui/icons";

export default function ThemeToggle() {
    const [darkMode, setDarkMode] = useAtom(darkModeAtom);
    return (
        <Switch isSelected={darkMode} onChange={setDarkMode} size="lg">
            {({isSelected}) => (
                <>
                    <Switch.Control>
                        <Switch.Thumb>
                            <Switch.Icon>
                                {isSelected ? (
                                    <Moon className="size-3 text-inherit opacity-70"/>
                                ) : (
                                    <Sun className="size-3 text-inherit opacity-100"/>
                                )}
                            </Switch.Icon>
                        </Switch.Thumb>
                    </Switch.Control>
                </>
            )}
        </Switch>
    )
}