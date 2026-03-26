import { useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router';

export default function Layout() {
  const location = useLocation();
  const isHomePage = location.pathname === '/home' || location.pathname === '/';


  return (
    <>
      <div className="flex flex-col h-screen">
        <header>
          <h1>Pokemon App</h1>
          <nav>
            <Link to="/home"></Link>
          </nav>
        </header>
        {isHomePage && (
          <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
              alt="Pikachu de bienvenida"
              style={{ height: '200px' }}
            />
          </div>
        )}
        <main className="flex flex-col flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
    </>
  );
}
