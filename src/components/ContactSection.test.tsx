import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ContactSection from './ContactSection';

describe('ContactSection Component', () => {
  it('renders contact form and Credly 13 Badges card', () => {
    render(<ContactSection />);

    expect(screen.getByText(/13 Badges/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Nome/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^E-mail$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Mensagem/i)).toBeInTheDocument();
  });

  it('shows validation errors when submitting empty form', () => {
    render(<ContactSection />);

    const submitBtn = screen.getByRole('button', { name: /Enviar Mensagem/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Informe seu nome/i)).toBeInTheDocument();
    expect(screen.getByText(/Informe um endereço de e-mail válido/i)).toBeInTheDocument();
    expect(screen.getByText(/Escreva uma mensagem/i)).toBeInTheDocument();
  });
});
