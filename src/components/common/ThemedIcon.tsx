import React from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface ThemedIconProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    lightSrc: string;
    darkSrc: string;
}

export function ThemedIcon({ lightSrc, darkSrc, alt, className, ...props }: ThemedIconProps) {
    const { theme } = useTheme();

    return (
        <img
            src={theme === 'dark' ? darkSrc : lightSrc}
            alt={alt}
            className={className}
            {...props}
        />
    );
}
