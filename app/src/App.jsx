import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MarketingSite } from './marketing/MarketingSite.jsx';
import { ComandaProvider } from './comanda/ComandaContext.jsx';
import { ComandaLayout } from './comanda/ComandaLayout.jsx';
import { LoginScreen } from './comanda/screens/LoginScreen.jsx';
import { MesasScreen } from './comanda/screens/MesasScreen.jsx';
import { MenuScreen } from './comanda/screens/MenuScreen.jsx';
import { ComandaScreen } from './comanda/screens/ComandaScreen.jsx';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ComandaProvider>
        <Routes>
          <Route path="/" element={<MarketingSite />} />
          <Route path="/comanda" element={<LoginScreen />} />
          <Route element={<ComandaLayout />}>
            <Route path="/comanda/mesas" element={<MesasScreen />} />
            <Route path="/comanda/mesa/:id/pedido" element={<MenuScreen />} />
            <Route path="/comanda/mesa/:id/comanda" element={<ComandaScreen />} />
          </Route>
        </Routes>
      </ComandaProvider>
    </BrowserRouter>
  );
}
