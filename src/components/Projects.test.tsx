import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Projects from './Projects';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Projects Component', () => {
  it('renders all 6 GitHub projects by default', () => {
    render(<Projects />);

    PORTFOLIO_DATA.projects.forEach((project) => {
      expect(screen.getByText(project.title)).toBeInTheDocument();
    });
  });

  it('filters projects by category tab', () => {
    render(<Projects />);

    const distributedTab = screen.getByRole('tab', { name: /Sistemas Distribuídos/i });
    fireEvent.click(distributedTab);

    expect(screen.getByText(/FlashSale Chaos Lab/i)).toBeInTheDocument();
    expect(screen.getByText(/Mini Ledger/i)).toBeInTheDocument();
    expect(screen.queryByText(/EKS Express/i)).not.toBeInTheDocument();
  });

  it('opens and closes the Case Study modal with technical details', () => {
    render(<Projects />);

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
