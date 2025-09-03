'use client'

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@radix-ui/react-dropdown-menu";
import { useTheme } from "next-themes";
import { MoonIcon, SunIcon, SunMoon } from 'lucide-react';

const ModeToggle = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const themes = [
    { key: 'system', label: 'خودکار', icon: <SunMoon /> },
    { key: 'dark', label: 'تاریک', icon: <MoonIcon /> },
    { key: 'light', label: 'روشن', icon: <SunIcon /> },
  ];

  const currentIcon = themes.find(t => t.key === theme)?.icon || <SunMoon />;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="focus-visible:ring-2 focus-visible:ring-offset-0 transition-colors duration-200"
        >
          {currentIcon}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-md shadow-lg p-2">
        <DropdownMenuLabel>حالت صفحه</DropdownMenuLabel>
        <DropdownMenuSeparator />

        {themes.map(({ key, label }) => (
          <DropdownMenuCheckboxItem
            key={key}
            checked={theme === key}
            onClick={() => setTheme(key)}
          >
            {label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ModeToggle;
