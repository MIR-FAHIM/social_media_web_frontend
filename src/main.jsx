import React from 'react';
import ReactDOM from 'react-dom/client';
import AppRouter from './Router';
import './i18n';
import './index.css';
import { appname } from '../src/api/config'; // adjust path as needed
import { ColorModeContext, useMode } from './theme';
import { CssBaseline, ThemeProvider } from '@mui/material';

// Set document title
document.title = appname;

function Root() {
    const [theme, colorMode] = useMode();

    return (
        <React.StrictMode>
            <ColorModeContext.Provider value={colorMode}>
                <ThemeProvider theme={theme}>
                    <CssBaseline />
                    <AppRouter />
                </ThemeProvider>
            </ColorModeContext.Provider>
        </React.StrictMode>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<Root />);