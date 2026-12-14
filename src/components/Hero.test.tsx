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

  it('renders status badges and impact telemetry metrics', () => {
    render(<Hero />);

    expect(
      screen.getByText(/DISPONÍVEL: PRESENCIAL OU REMOTO • MUDANÇA & INÍCIO IMEDIATO/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/LFCA & OCI CERTIFIED/i)).toBeInTheDocument();

    PORTFOLIO_DATA.telemetry.forEach((metric) => {
      expect(screen.getByText(metric.value)).toBeInTheDocument();
      expect(screen.getByText(metric.label)).toBeInTheDocument();
    });

    expect(screen.queryByText(/Provedores Hospitalares/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Credly \(13 Badges\)/i)).toBeInTheDocument();
  });

  it('renders engineering pillar cards with badges, titles and tags', () => {
    render(<Hero />);

    PORTFOLIO_DATA.engineeringPillars.forEach((pillar) => {
      expect(screen.getByText(pillar.title)).toBeInTheDocument();
      expect(screen.getByText(pillar.badge)).toBeInTheDocument();
      expect(screen.getByText(pillar.description)).toBeInTheDocument();
      pillar.tags.forEach((tag) => {
        expect(screen.getByText(tag)).toBeInTheDocument();
      });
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
