import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Certifications from './Certifications';
import { PORTFOLIO_DATA } from '../data/portfolioData';

describe('Certifications Component', () => {
  it('renders section title, Credly profile link, and only 2 tabs with Official Certifications active by default', () => {
    render(<Certifications />);

    expect(screen.getByText(/Certificações Oficiais & Skill Badges/i)).toBeInTheDocument();
    expect(screen.getByText(/Ver Perfil Completo no Credly/i)).toBeInTheDocument();

    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(2);
    expect(screen.queryByRole('tab', { name: /Destaques no Portfólio/i })).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Certificações Oficiais/i })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: /Skill Badges Práticos/i })).toHaveAttribute('aria-selected', 'false');
  });

  it('renders all 5 official certifications by default including Magalu Cloud Fundamentos', () => {
    render(<Certifications />);

    expect(screen.getByText(/LFCA: Linux Foundation Certified IT Associate/i)).toBeInTheDocument();
    expect(screen.getByText(/Oracle Cloud Infrastructure Certified Foundations Associate/i)).toBeInTheDocument();
    expect(screen.getByText(/Oracle Cloud Infrastructure Certified AI Foundations Associate/i)).toBeInTheDocument();
    expect(screen.getByText(/Oracle Agentic AI Foundations Associate/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /Magalu Cloud Fundamentos/i })).toBeInTheDocument();
    expect(screen.queryByText(/Deploy Kubernetes Applications on Google Cloud/i)).not.toBeInTheDocument();
  });

  it('switches to Skill Badges tab to show Google Cloud and Cisco skill badges', () => {
    render(<Certifications />);

    fireEvent.click(screen.getByRole('tab', { name: /Skill Badges Práticos/i }));

    expect(screen.getByText(/Deploy Kubernetes Applications on Google Cloud/i)).toBeInTheDocument();
    expect(screen.getByText(/Manage Kubernetes in Google Cloud/i)).toBeInTheDocument();
    expect(screen.getByText(/Introduction to Cybersecurity/i)).toBeInTheDocument();
    expect(screen.queryByText(/LFCA: Linux Foundation Certified IT Associate/i)).not.toBeInTheDocument();
  });

  it('routes Oracle certifications to /badges/other and others to the standard Credly URL', () => {
    const oracleCerts = PORTFOLIO_DATA.certifications.filter((c) => c.issuer === 'Oracle');
    const otherCerts = PORTFOLIO_DATA.certifications.filter((c) => c.issuer !== 'Oracle');

    oracleCerts.forEach((cert) => {
      expect(cert.credlyUrl).toBe('https://www.credly.com/users/guilherme-souza.97d0f101/badges/other');
    });

    otherCerts.forEach((cert) => {
      expect(cert.credlyUrl).toBe('https://www.credly.com/users/guilherme-souza.97d0f101/edit/badges/credly');
    });
  });
});
