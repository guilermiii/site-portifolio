import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Projects from './Projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Projects Component', () => {
  it('renders all 6 GitHub projects and deep-dive links for the 4 featured repositories', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    PORTFOLIO_DATA.projects.forEach((project) => {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    });

    const articleLinks = screen.getAllByRole('link', { name: /Ler Artigo Completo/i });
    expect(articleLinks).toHaveLength(4);
    expect(articleLinks.map((el) => el.getAttribute('href'))).toEqual([
      '/projetos/eks-express',
      '/projetos/iac-oci',
      '/projetos/monitoring-always-free-oci',
      '/projetos/nsse-iac',
    ]);
  });

  it('filters projects by category tab', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const distributedTab = screen.getByRole('tab', { name: /Sistemas Distribuídos/i });
    fireEvent.click(distributedTab);

    expect(screen.getByText(/FlashSale Chaos Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Mini Ledger/i)).toBeInTheDocument();
    expect(screen.queryByText(/EKS Express/i)).not.toBeInTheDocument();
  });

  it('opens and closes the Case Study modal for projects without a dedicated article', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const caseStudyButtons = screen.getAllByRole('button', { name: /Ver Case Study/i });
    fireEvent.click(caseStudyButtons[0]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Contexto & Problema/i)).toBeInTheDocument();
    expect(screen.getByText(/Arquitetura & Decisões Técnicas/i)).toBeInTheDocument();
    expect(screen.getByText(/Resultados & Impacto/i)).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /Fechar janela/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
