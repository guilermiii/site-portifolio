import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProjectArticlePage from './ProjectArticlePage';

describe('ProjectArticlePage', () => {
  it('renders the EKS Express + Estudo-AI markdown deep-dive with both GitHub links and screenshot gallery', () => {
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
    expect(screen.getByText(/Capturas Reais da Aplicação/i)).toBeInTheDocument();

    const zoomBtn = screen.getByRole('button', { name: /Ampliar captura: Antigravity CLI/i });
    fireEvent.click(zoomBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Fechar visualização/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders the NSSE IaC article with roadmap, study notes and SVG diagram gallery', () => {
    render(
      <MemoryRouter initialEntries={['/projetos/nsse-iac']}>
        <Routes>
          <Route path="/projetos/:slug" element={<ProjectArticlePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: /NSSE IaC/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Repositório nsse-iac/i })).toHaveAttribute(
      'href',
      'https://github.com/guilermiii/nsse-iac'
    );
    expect(screen.getByText(/Roadmap Transparente das 7 Camadas/i)).toBeInTheDocument();
    expect(screen.getByText(/Arquitetura Implementada Atualmente/i)).toBeInTheDocument();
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
