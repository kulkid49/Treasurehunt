import { Routes, Route } from 'react-router-dom';
import ExpeditionMap from './pages/ExpeditionMap';
import StagePlay from './pages/StagePlay';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ExpeditionMap />} />
      <Route path="/stage/:stageId" element={<StagePlay />} />
    </Routes>
  );
}
