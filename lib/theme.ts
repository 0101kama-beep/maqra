export const Theme = {
  colors: {
    // Brand Colors
    primary: '#3B4CCA',       // Majorelle Blue (Moroccan cobalt blue)
    secondary: '#CA6641',     // Terracotta (warm clay red-orange)
    accent: '#3EB489',        // Mint Green (fresh tea green)
    
    // Statuses
    success: '#10B981',       // Success Green
    warning: '#F59E0B',       // Amber
    danger: '#EF4444',        // Coral Red
    
    // Theme backgrounds & surfaces (Light Mode)
    background: '#FDFBF7',     // Warm Sand Cream
    surface: '#FFFFFF',        // Pure White Card
    surfaceAlt: '#F5ECE3',     // Lighter Terracotta/Sand tint
    border: '#EAE5DC',         // Soft outline sand
    
    // Text colors (Light Mode)
    text: '#1E293B',           // Deep Obsidian
    textMuted: '#64748B',      // Medium Slate
    textLight: '#94A3B8',      // Light Slate
    textOnPrimary: '#FFFFFF',  // White on Blue
    
    // Dark Mode variants
    dark: {
      background: '#121214',
      surface: '#1E1E22',
      surfaceAlt: '#27272C',
      border: '#2A2A30',
      text: '#F8FAFC',
      textMuted: '#94A3B8',
    }
  },
  
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 40,
  },
  
  borderRadius: {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 24,
    round: 9999,
  },
  
  typography: {
    fontFamily: {
      regular: 'System',
      medium: 'System',
      bold: 'System',
    },
    sizes: {
      xs: 12,
      sm: 14,
      md: 16,
      lg: 18,
      xl: 20,
      xxl: 24,
      xxxl: 32,
    },
  },
  
  shadows: {
    sm: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#3B4CCA',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#CA6641',
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 6,
    }
  }
};
