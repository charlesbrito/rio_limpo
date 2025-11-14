import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Recycle, Droplets, Zap, Menu, X } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/reciclagem", label: "Reciclagem", icon: Recycle },
  { path: "/limpeza-rios", label: "Limpeza de Rios", icon: Droplets },
  { path: "/energia-sustentavel", label: "Energia Sustentável", icon: Zap }];


  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMenu}
        className="lg:hidden fixed top-4 left-4 z-50 bg-emerald-600 text-white p-3 rounded-lg shadow-lg hover:bg-emerald-700 transition-colors"
        aria-label="Toggle menu">

        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Overlay for mobile */}
      {isOpen &&
      <div
        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={closeMenu} />

      }

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 h-full bg-gradient-to-b from-emerald-800 to-emerald-900 text-white shadow-2xl z-50
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        w-64 lg:w-64
      `}>
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8 mt-12 lg:mt-0">
            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Recycle className="w-7 h-7" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl font-bold truncate">Rio Limpo</h1>
              <p className="text-xs text-emerald-300 truncate">Projeto Universitário</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenu}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive ?
                  "bg-emerald-600 shadow-lg scale-105" :
                  "hover:bg-emerald-700 hover:translate-x-1"}`
                  }>

                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </Link>);

            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 bg-emerald-950 bg-opacity-50">
          <p className="text-xs text-emerald-300 text-center">© 2025 Projeto de Extensão

          </p>
        </div>
      </aside>
    </>);

};

export default Sidebar;