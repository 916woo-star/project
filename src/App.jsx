import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardMain from './pages/DashboardMain';
import './css/dashboard.css'; // 왼쪽 탐색기 구조에 맞게 src/css/dashboard.css를 불러옵니다.

function App() {
  return (
    <Router>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<DashboardMain />} />
        </Routes>
      </DashboardLayout>
    </Router>
  );
}

export default App;