import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { CharacterPanel } from './components/CharacterPanel';
import { Characters } from './pages/Characters';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Characters />}>
          <Route path="details/:id" element={<CharacterPanel />} />
        </Route>
        <Route path="about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
