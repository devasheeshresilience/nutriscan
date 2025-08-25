
import React from 'react';
import { HomeIcon, PlusCircleIcon } from './icons/Icons';

type View = 'dashboard' | 'add';

interface BottomNavProps {
  currentView: View;
  setView: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ label, isActive, onClick, children }) => {
  const activeClasses = 'text-indigo-600';
  const inactiveClasses = 'text-gray-500';

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center w-full transition-colors ${isActive ? activeClasses : inactiveClasses}`}
    >
      {children}
      <span className={`text-xs font-medium ${isActive ? 'font-bold' : ''}`}>{label}</span>
    </button>
  );
};


const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-200 shadow-lg">
      <div className="container mx-auto max-w-lg h-full flex justify-around items-center">
        <NavItem label="Home" isActive={currentView === 'dashboard'} onClick={() => setView('dashboard')}>
          <HomeIcon />
        </NavItem>
        <NavItem label="Add Food" isActive={currentView === 'add'} onClick={() => setView('add')}>
          <PlusCircleIcon />
        </NavItem>
      </div>
    </nav>
  );
};

export default BottomNav;
