import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProjectArticlePage from './ProjectArticlePage';

describe('ProjectArticlePage', () => {
  it('renders the EKS Express + Estudo-AI deep-dive with real screenshots gallery and zoomable lightbox', () => {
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
    expect(screen.getByText(/Capturas Reais/i)).toBeInTheDocument();

    const zoomBtn = screen.getByRole('button', { name: /Ampliar captura: Antigravity CLI/i });
    fireEvent.click(zoomBtn);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Aumentar zoom/i }));
    expect(screen.getByText('125%')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Fechar visualização/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders the NSSE IaC article without fake screenshots section and supports zoom on inline diagrams', () => {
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
    expect(screen.getByText(/Roadmap Completo das 7 Camadas/i)).toBeInTheDocument();
    expect(screen.queryByText(/Capturas Reais/i)).not.toBeInTheDocument();

    const expandInlineDiagram = screen.getByRole('button', {
      name: /Expandir imagem: Arquitetura atualmente implementada/i,
    });
    fireEvent.click(expandInlineDiagram);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Aumentar zoom/i }));
    expect(screen.getByText('125%')).toBeInTheDocument();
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
