"use client";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MonitorIcon, MoonIcon, SunIcon } from "lucide-react";

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  // TODO: Look further more into this hook
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) return null; // Avoid hydration errors

  return (
    <Tabs defaultValue={theme}>
      <TabsList className='border'>
        <TabsTrigger value='system'>System</TabsTrigger>
        <TabsTrigger value='light' onClick={() => setTheme("light")}>
          <SunIcon className='size-4' />
        </TabsTrigger>

        <TabsTrigger value='dark' onClick={() => setTheme("dark")}>
          <MoonIcon className='size-4 rotate-90 transition-all duration-300 dark:rotate-0' />
        </TabsTrigger>

        <TabsTrigger value='system' onClick={() => setTheme("system")}>
          <MonitorIcon className='size-4' />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
