// client/src/App.tsx
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import DataTools from '@/pages/DataTools';
import CookMode from '@/pages/CookMode';
import Details from '@/pages/Details';
import Favorites from '@/pages/Favorites';
import Home from '@/pages/Home';
import MealPlan from '@/pages/MealPlan';
import NotFound from '@/pages/NotFound';
import ShoppingList from '@/pages/ShoppingList';

/**
 * Pages are imported eagerly (they're small) so the whole UI is part of the
 * precached bundle and every route renders offline on first try.
 */
export default function App() {
  return (
    <Routes>
      {/* Cook mode is full-screen, outside the normal header/footer. */}
      <Route path="meal/:id/cook" element={<CookMode />} />
      <Route element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="meal/:id" element={<Details />} />
        <Route path="favorites" element={<Favorites />} />
        <Route path="list" element={<ShoppingList />} />
        <Route path="plan" element={<MealPlan />} />
        <Route path="data" element={<DataTools />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
