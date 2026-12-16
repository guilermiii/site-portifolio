import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Experience from './Experience';

describe('Experience (sobre.) Component', () => {
  it('renders sobre. display heading and approved Option A bio text', () => {
    render(<Experience />);

    expect(screen.getByRole('heading', { level: 2, name: /sobre\./i })).toBeInTheDocument();
    expect(screen.getByText(/Oi, sou mineiro, estudante de Sistemas de Informação/i)).toBeInTheDocument();
  });

  it('renders Unimed experience with all 3 consecutive roles', () => {
    render(<Experience />);

    expect(screen.getByText(/Unimed Cooperativa de Trabalho Médico/i)).toBeInTheDocument();
    expect(screen.getByText(/02\/2025 – 25\/08\/2026/i)).toBeInTheDocument();

    expect(screen.getByText('Analista de TI')).toBeInTheDocument();
    expect(screen.getByText('Analista de Infraestrutura de Redes')).toBeInTheDocument();
    expect(screen.getByText('Auxiliar de TI')).toBeInTheDocument();
  });

  it('renders key technical highlights: Zabbix 7 LTS, Veeam, and RPO reduction', () => {
    render(<Experience />);

    expect(screen.getAllByText(/Zabbix 7 LTS/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/24 horas para 10 minutos/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Veeam Backup & Replication/i).length).toBeGreaterThanOrEqual(1);
  });

  it('renders Stratus Telecom experience', () => {
    render(<Experience />);

    expect(screen.getByText(/Stratus Telecomunicações/i)).toBeInTheDocument();
    expect(screen.getByText(/Analista de Telecomunicações Interno/i)).toBeInTheDocument();
  });
});
