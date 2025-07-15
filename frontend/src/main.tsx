import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { themeSwitcher } from '@siemens/ix';
import { registerTheme } from '@siemens/ix-echarts';
import * as echarts from 'echarts/core';

// Aplicamos y registramos el tema dark
registerTheme(echarts);
themeSwitcher.setTheme('theme-classic-dark');

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
