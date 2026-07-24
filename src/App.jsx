import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import ExpeditionMap from './pages/ExpeditionMap';
import StagePlay from './pages/StagePlay';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/map" element={<ExpeditionMap />} />
      <Route path="/stage/:stageId" element={<StagePlay />} />
    </Routes>
  );
}
