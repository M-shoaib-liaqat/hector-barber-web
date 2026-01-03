
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const Root = () => {
  // We need to manage the global state here or in App to bridge Header and App
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    const handleOpen = () => setIsBookingOpen(true);
    window.addEventListener('open-booking', handleOpen);
    return () => window.removeEventListener('open-booking', handleOpen);
  }, []);

  // Since App already has its own state in the previous version, 
  // let's just make App accept a prop or manage it globally here.
  // Actually, let's keep it simple: just wrap App.
  return <App initialBookingState={isBookingOpen} onBookingStateChange={setIsBookingOpen} />;
};

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
