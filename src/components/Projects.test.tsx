import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Projects from './Projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Projects Component', () => {
  it('renders all 5 projects with Artigo Disponível badges and Ler Artigo links for all 5 featured repositories', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    PORTFOLIO_DATA.projects.forEach((project) => {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    });

    const articleAvailableBadges = screen.getAllByText(/Artigo Disponível/i);
    expect(articleAvailableBadges).toHaveLength(5);

    const readArticleLinks = screen.getAllByRole('link', { name: /Ler Artigo/i });
    expect(readArticleLinks).toHaveLength(5);
    expect(readArticleLinks.map((el) => el.getAttribute('href'))).toEqual([
      '/projetos/eks-express',
      '/projetos/iac-oci',
      '/projetos/monitoring-always-free-oci',
      '/projetos/nsse-iac',
      '/projetos/cap-acid-base-lab',
    ]);
  });

  it('filters projects by category tab and shows unified CAP/ACID/BASE lab with both GitHub links', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const distributedTab = screen.getByRole('tab', { name: /Sistemas Distribuídos/i });
    fireEvent.click(distributedTab);

    expect(screen.getByText(/Estudo Teorema CAP, ACID & BASE/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /FlashSale Chaos \(CAP\)/i })).toHaveAttribute(
      'href',
      'https://github.com/guilermiii/lab-CAP-flash-sale-chaos'
    );
    expect(screen.getByRole('link', { name: /Mini Ledger \(ACID\)/i })).toHaveAttribute(
      'href',
      'https://github.com/guilermiii/ACID-lab-mini-ledger'
    );
    expect(screen.queryByText(/EKS Express/i)).not.toBeInTheDocument();
  });

  it('opens and closes the Case Study modal', () => {
    render(
      <MemoryRouter>
        <Projects />
      </MemoryRouter>
    );

    const caseStudyButtons = screen.getAllByRole('button', { name: /Ver Case Study/i });
    fireEvent.click(caseStudyButtons[caseStudyButtons.length - 1]);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Contexto & Problema/i)).toBeInTheDocument();
    expect(screen.getByText(/Arquitetura & Decisões Técnicas/i)).toBeInTheDocument();
    expect(screen.getByText(/Resultados & Impacto/i)).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: /Fechar janela/i });
    fireEvent.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
