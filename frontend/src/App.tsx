import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './layout/Header';
import Sidebar from './layout/Sidebar';
import OutageChart from './charts/OutageChart';

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <div style={{ display: 'flex', height: 'calc(100vh - 4rem)' }}>
        <Sidebar />
        <main style={{ flex: 1, padding: '1rem', overflow: 'auto' }}>
          <Routes>
            <Route path="/" element={<OutageChart />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
