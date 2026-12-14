import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProjectArticlePage from './ProjectArticlePage';

describe('ProjectArticlePage', () => {
  it('renders the EKS Express + Estudo-AI markdown deep-dive with both GitHub links', () => {
    render(
      <MemoryRouter initialEntries={['/projetos/eks-express']}>
        <Routes>
          <Route path="/projetos/:slug" element={<ProjectArticlePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: /EKS Express & Estudo-AI/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Repositório eks-express/i })).toHaveAttribute(
      'href',
      'https://github.com/guilermiii/eks-express'
    );
    expect(screen.getByRole('link', { name: /Repositório estudo-ai/i })).toHaveAttribute(
      'href',
      'https://github.com/guilermiii/estudo-ai'
    );
    expect(screen.getByText(/Correlação com o/i)).toBeInTheDocument();
  });

  it('renders a friendly not-found state for unknown slugs', () => {
    render(
      <MemoryRouter initialEntries={['/projetos/slug-inexistente']}>
        <Routes>
          <Route path="/projetos/:slug" element={<ProjectArticlePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText(/Artigo não encontrado/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Voltar para Projetos/i })).toHaveAttribute('href', '/#projects');
  });
});
