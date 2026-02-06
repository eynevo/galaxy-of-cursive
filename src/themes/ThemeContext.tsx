import { createContext, useContext, type ReactNode } from 'react';

interface ThemeContextValue {
  theme: 'space';
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'space',
});

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const value: ThemeContextValue = {
    theme: 'space',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
