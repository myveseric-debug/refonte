import React from 'react';
import { Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  children: React.ReactNode;
}

export const PrivateRoute = ({ children }: PrivateRouteProps) => {
  // On vérifie la présence du token dans le localStorage
  const token = localStorage.getItem('bange_token');

  // Si le token existe, on affiche la page demandée (children)
  // Sinon, on redirige vers la page de login
  return token ? <>{children}</> : <Navigate to="/admin/login" />;
};