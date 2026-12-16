import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Hero from './Hero';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Hero Component', () => {
  it('renders user-approved editorial Hero copy and portrait image', () => {
    render(<Hero />);

    expect(screen.getByText(PORTFOLIO_DATA.profile.heroGreeting)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: /Pedreiro de \.yaml/i })).toBeInTheDocument();
    expect(screen.getByText(/Cloud, DevOps & SRE, onpremise/i)).toBeInTheDocument();
    expect(screen.getByText(PORTFOLIO_DATA.profile.heroDescription)).toBeInTheDocument();
    expect(screen.getByAltText(`Foto profissional de ${PORTFOLIO_DATA.profile.name}`)).toBeInTheDocument();
  });

  it('renders availability badge and the 4 standardized highlight cards', () => {
    render(<Hero />);

    expect(screen.getByText(/Disponível: Presencial ou Remoto • Início Imediato/i)).toBeInTheDocument();

    PORTFOLIO_DATA.telemetry.forEach((card) => {
      expect(screen.getByText(card.value)).toBeInTheDocument();
      if (card.label) {
        expect(screen.getByText(card.label)).toBeInTheDocument();
      }
      expect(screen.getByText(card.sub)).toBeInTheDocument();
    });

    expect(screen.getByText('UNOPAR')).toBeInTheDocument();
    expect(screen.getByText('Bacharelado em Sistemas de Informação')).toBeInTheDocument();
    expect(screen.getByText('Ambientes de Missão Crítica em Saúde e Telecom')).toBeInTheDocument();
    expect(screen.getByText(/3x Oracle OCI \(Infraestrutura e IA\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/1\.320h/i)).not.toBeInTheDocument();
  });

  it('renders primary CTAs (Download Resume and View Projects)', () => {
    render(<Hero />);

    const cvBtn = screen.getByRole('link', { name: /Baixar Currículo/i });
    expect(cvBtn).toHaveAttribute('href', PORTFOLIO_DATA.profile.resumePdf);
    expect(cvBtn).toHaveAttribute('download', 'curriculo-guilherme-souza.pdf');

    const projectsBtn = screen.getByRole('link', { name: /Ver Projetos/i });
    expect(projectsBtn).toHaveAttribute('href', '#projects');
  });
});
