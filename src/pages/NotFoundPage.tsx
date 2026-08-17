import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center p-6 text-center space-y-6">
      <div className="p-4 bg-purple-600/20 text-purple-400 rounded-3xl border border-purple-500/30">
        <QrCode className="h-12 w-12" />
      </div>
      <h1 className="text-6xl font-black">404</h1>
      <h2 className="text-2xl font-bold">Page Not Found</h2>
      <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
        The digital menu page or admin route you are looking for might have been moved, deleted, or does not exist.
      </p>
      <Link to="/">
        <Button variant="primary" size="md" icon={Home}>
          Return to Homepage
        </Button>
      </Link>
    </div>
  );
};
