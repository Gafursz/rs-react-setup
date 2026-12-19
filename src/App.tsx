import { Route, Routes } from 'react-router';
import { Layout } from './components/Layout';
import { About } from './pages/About';
import { Characters } from './pages/Characters';

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Characters />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<h2>Page not found</h2>} />
      </Route>
    </Routes>
  );
}
