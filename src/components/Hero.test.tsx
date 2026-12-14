import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Hero Component', () => {
  it('renders name, portrait image, headline and main title', () => {
    render(<Hero />);

    expect(screen.getAllByText(PORTFOLIO_DATA.profile.name).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/DevOps & SRE/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByAltText(`Foto profissional de ${PORTFOLIO_DATA.profile.name}`)).toBeInTheDocument();
  });

  it('renders status badges and the 4 real fact strip items', () => {
    render(<Hero />);

    expect(
      screen.getByText(/DISPONÍVEL: PRESENCIAL OU REMOTO • MUDANÇA & INÍCIO IMEDIATO/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/LFCA & OCI CERTIFIED/i)).toBeInTheDocument();

    PORTFOLIO_DATA.telemetry.forEach((fact) => {
      expect(screen.getByText(fact.value)).toBeInTheDocument();
      expect(screen.getByText(fact.label)).toBeInTheDocument();
    });

    expect(screen.queryByText(/Provedores Hospitalares/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Credly \(13 Badges\)/i)).toBeInTheDocument();
  });

  it('renders the 3 clickable Bento highlight cards linking to Experience, Projects and Certifications', () => {
    render(<Hero />);

    PORTFOLIO_DATA.heroHighlights.forEach((card) => {
      const link = screen.getByRole('link', { name: new RegExp(card.title, 'i') });
      expect(link).toHaveAttribute('href', card.href);
      expect(screen.getByText(card.description)).toBeInTheDocument();
    });
  });

  it('renders primary CTAs (Projects + CV) and social links', () => {
    render(<Hero />);

    const projectsBtn = screen.getByRole('link', { name: /Explorar Projetos IaC/i });
    expect(projectsBtn).toHaveAttribute('href', '#projects');

    const cvBtn = screen.getByRole('link', { name: /Baixar CV \(PDF\)/i });
    expect(cvBtn).toHaveAttribute('href', PORTFOLIO_DATA.profile.resumePdf);

    const terminalLink = screen.getByRole('link', { name: /Terminal Interativo/i });
    expect(terminalLink).toHaveAttribute('href', '#terminal');

    const linkedinLink = screen.getByRole('link', { name: /LinkedIn/i });
    expect(linkedinLink).toHaveAttribute('href', PORTFOLIO_DATA.profile.linkedin);

    const githubLink = screen.getByRole('link', { name: /GitHub/i });
    expect(githubLink).toHaveAttribute('href', PORTFOLIO_DATA.profile.github);
  });
});
