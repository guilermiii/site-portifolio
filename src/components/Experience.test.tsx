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

  it('renders key technical highlights: Zabbix 7 LTS, Veeam, RPO reduction, and split VPN/reverse-proxy/EDR items without Nginx', () => {
    render(<Experience />);

    expect(screen.getAllByText(/Zabbix 7 LTS/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/renovação e padronização de 70% de todo o parque de microcomputadores da Unimed/i)).toBeInTheDocument();
    expect(screen.getByText(/24 horas para 10 minutos/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Veeam Backup & Replication/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/Implantação e administração de proxy-reverso/i)).toBeInTheDocument();
    expect(screen.getByText(/Implantação e gestão de proteção de endpoints com solução EDR\/XDR/i)).toBeInTheDocument();
    expect(screen.queryByText(/Nginx/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Telemetria avançada/i)).not.toBeInTheDocument();
  });

  it('renders Stratus Telecom experience with realistic first-role copy', () => {
    render(<Experience />);

    expect(screen.getByText(/Stratus Telecomunicações/i)).toBeInTheDocument();
    expect(screen.getByText(/Analista de Telecomunicações Interno/i)).toBeInTheDocument();
    expect(screen.getByText(/Primeira experiência em telecomunicações/i)).toBeInTheDocument();
  });
});
