import { AppRouter } from '@/router/AppRouter';
import { SvgSprite } from './components/utils/SvgSprite';

function App() {
  return (
    <main className="app-shell">
      <div className="app-container">
        <SvgSprite />
        <AppRouter />
      </div>
    </main>
  );
}

export default App;
