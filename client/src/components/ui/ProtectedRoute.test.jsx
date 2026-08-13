import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import { AuthProvider } from '../../context/AuthContext';
import * as authApi from '../../api/auth';

vi.mock('../../api/auth');

function renderProtected() {
  return render(
    <MemoryRouter initialEntries={['/dashboard']}>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<div>Login Page</div>} />
          <Route path="/dashboard" element={<ProtectedRoute><div>Secret Dashboard</div></ProtectedRoute>} />
        </Routes>
      </AuthProvider>
    </MemoryRouter>
  );
}

describe('ProtectedRoute', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('redirects to /login when logged out', async () => {
    renderProtected();
    await waitFor(() => expect(screen.getByText('Login Page')).toBeInTheDocument());
    expect(screen.queryByText('Secret Dashboard')).not.toBeInTheDocument();
  });

  it('renders the protected content when a valid session is restored', async () => {
    localStorage.setItem('agrilens_token', 'valid-token');
    localStorage.setItem('agrilens_user', JSON.stringify({ id: '1', name: 'Test Farmer' }));
    authApi.fetchMe.mockResolvedValue({ user: { id: '1', name: 'Test Farmer' } });

    renderProtected();

    await waitFor(() => expect(screen.getByText('Secret Dashboard')).toBeInTheDocument());
  });
});
