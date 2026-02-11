import { createTheme, ThemeOptions } from '@mui/material/styles';

/**
 * Theme configuration for Generators4AI
 * Futuristic dark theme with cyan and purple accents
 */
export const themeOptions: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: {
      main: '#00D4FF', // Cyan accent
      light: '#66E3FF',
      dark: '#00A3CC',
      contrastText: '#0A0E1A',
    },
    secondary: {
      main: '#B042FF', // Purple accent
      light: '#D68FFF',
      dark: '#8A2BE2',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#0A0E1A', // Deep space blue
      paper: '#151A2E',
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B0B8D4',
    },
    error: {
      main: '#FF5252',
      light: '#FF8A80',
      dark: '#C62828',
    },
    warning: {
      main: '#FFA726',
      light: '#FFB74D',
      dark: '#F57C00',
    },
    success: {
      main: '#66BB6A',
      light: '#81C784',
      dark: '#388E3C',
    },
    info: {
      main: '#29B6F6',
      light: '#4FC3F7',
      dark: '#0288D1',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
      lineHeight: 1.2,
    },
    h2: {
      fontSize: '2.5rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
    h3: {
      fontSize: '2rem',
      fontWeight: 600,
      letterSpacing: '-0.01em',
      lineHeight: 1.4,
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      letterSpacing: '0',
      lineHeight: 1.5,
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      letterSpacing: '0',
      lineHeight: 1.5,
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 600,
      letterSpacing: '0.01em',
      lineHeight: 1.6,
    },
    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.75,
    },
    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.57,
    },
    body1: {
      fontSize: '1rem',
      fontWeight: 400,
      lineHeight: 1.5,
    },
    body2: {
      fontSize: '0.875rem',
      fontWeight: 400,
      lineHeight: 1.43,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
    },
    caption: {
      fontSize: '0.75rem',
      fontWeight: 400,
      lineHeight: 1.66,
    },
    overline: {
      fontSize: '0.75rem',
      fontWeight: 600,
      lineHeight: 2.66,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 4px 20px rgba(0, 212, 255, 0.15)', // Primary glow
    '0 4px 20px rgba(176, 66, 255, 0.15)', // Secondary glow
    '0 6px 30px rgba(0, 212, 255, 0.2)',
    '0 8px 40px rgba(0, 212, 255, 0.25)',
    '0 10px 50px rgba(0, 212, 255, 0.3)',
    '0 12px 60px rgba(176, 66, 255, 0.25)',
    '0 14px 70px rgba(176, 66, 255, 0.3)',
    '0 16px 80px rgba(0, 0, 0, 0.4)',
    '0 18px 90px rgba(0, 0, 0, 0.45)',
    '0 20px 100px rgba(0, 0, 0, 0.5)',
    '0 22px 110px rgba(0, 0, 0, 0.55)',
    '0 24px 120px rgba(0, 0, 0, 0.6)',
    '0 26px 130px rgba(0, 0, 0, 0.65)',
    '0 28px 140px rgba(0, 0, 0, 0.7)',
    '0 30px 150px rgba(0, 0, 0, 0.75)',
    '0 32px 160px rgba(0, 0, 0, 0.8)',
    '0 34px 170px rgba(0, 0, 0, 0.85)',
    '0 36px 180px rgba(0, 0, 0, 0.9)',
    '0 38px 190px rgba(0, 0, 0, 0.95)',
    '0 40px 200px rgba(0, 0, 0, 1)',
    '0 42px 210px rgba(0, 0, 0, 1)',
    '0 44px 220px rgba(0, 0, 0, 1)',
    '0 46px 230px rgba(0, 0, 0, 1)',
    '0 48px 240px rgba(0, 0, 0, 1)',
  ],
  spacing: 8, // Base spacing unit: 8px
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      standard: 300,
      complex: 375,
      enteringScreen: 225,
      leavingScreen: 195,
    },
    easing: {
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '0.875rem',
          fontWeight: 600,
          transition: 'all 0.3s ease',
        },
        contained: {
          boxShadow: '0 4px 14px rgba(0, 212, 255, 0.3)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(0, 212, 255, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
        containedSecondary: {
          boxShadow: '0 4px 14px rgba(176, 66, 255, 0.3)',
          '&:hover': {
            boxShadow: '0 6px 20px rgba(176, 66, 255, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
        outlined: {
          borderWidth: 2,
          '&:hover': {
            borderWidth: 2,
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(145deg, #151A2E 0%, #1A2035 100%)',
          border: '1px solid rgba(0, 212, 255, 0.1)',
          borderRadius: 16,
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: 'rgba(0, 212, 255, 0.3)',
            transform: 'translateY(-4px)',
            boxShadow: '0 8px 30px rgba(0, 212, 255, 0.2)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
        elevation1: {
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        },
        elevation2: {
          boxShadow: '0 6px 30px rgba(0, 0, 0, 0.25)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
            transition: 'all 0.3s ease',
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(0, 212, 255, 0.5)',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderWidth: 2,
              borderColor: '#00D4FF',
              boxShadow: '0 0 0 4px rgba(0, 212, 255, 0.1)',
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 500,
        },
        filled: {
          backgroundColor: 'rgba(0, 212, 255, 0.15)',
          color: '#66E3FF',
          '&:hover': {
            backgroundColor: 'rgba(0, 212, 255, 0.25)',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#1A2035',
          border: '1px solid rgba(0, 212, 255, 0.2)',
          borderRadius: 8,
          fontSize: '0.75rem',
          padding: '8px 12px',
        },
        arrow: {
          color: '#1A2035',
          '&::before': {
            border: '1px solid rgba(0, 212, 255, 0.2)',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(21, 26, 46, 0.8)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#151A2E',
          borderRight: '1px solid rgba(0, 212, 255, 0.1)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          backgroundImage: 'linear-gradient(145deg, #151A2E 0%, #1A2035 100%)',
          border: '1px solid rgba(0, 212, 255, 0.2)',
          borderRadius: 16,
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: '1px solid rgba(176, 184, 212, 0.1)',
        },
        head: {
          fontWeight: 600,
          color: '#B0B8D4',
          textTransform: 'uppercase',
          fontSize: '0.75rem',
          letterSpacing: '0.08em',
        },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          height: 8,
          backgroundColor: 'rgba(0, 212, 255, 0.1)',
        },
        bar: {
          borderRadius: 4,
          background: 'linear-gradient(90deg, #00D4FF 0%, #B042FF 100%)',
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: {
          color: '#00D4FF',
        },
      },
    },
  },
};

/**
 * Main theme instance for the application
 */
export const theme = createTheme(themeOptions);
