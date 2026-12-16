import { describe, it, expect } from 'vitest';
import { PORTFOLIO_DATA } from './portfolioData';

describe('PORTFOLIO_DATA Integrity Tests', () => {
  describe('Profile, Hero & Availability', () => {
    it('should preserve user-approved Hero copy and availability', () => {
      expect(PORTFOLIO_DATA.profile.name).toBe('Guilherme de Souza');
      expect(PORTFOLIO_DATA.profile.fullName).toBe('Guilherme de Souza Mizael de Morais');
      expect(PORTFOLIO_DATA.profile.heroTitle).toBe('Pedreiro de .yaml');
      expect(PORTFOLIO_DATA.profile.heroSubtitle).toBe('Cloud, DevOps & SRE, onpremise');
      expect(PORTFOLIO_DATA.profile.heroDescription).toContain('missão crítica na Área da Saúde');
      expect(PORTFOLIO_DATA.profile.bio).toContain('Oi, sou mineiro');
      expect(PORTFOLIO_DATA.profile.resumePdf).toBe('/docs/curriculo-guilherme.pdf');
      expect(PORTFOLIO_DATA.profile.statusText).toContain('Disponível');
    });

    it('should contain the 4 standardized highlight cards (CEFET-MG, UNOPAR, 3+ Anos, 5 Certificações)', () => {
      expect(PORTFOLIO_DATA.telemetry).toHaveLength(4);
      const ids = PORTFOLIO_DATA.telemetry.map((t) => t.id);
      expect(ids).toEqual(['cefet', 'unopar', 'experience', 'certifications']);
      expect(PORTFOLIO_DATA.telemetry[0].sub).not.toContain('1.320');
      expect(PORTFOLIO_DATA.telemetry[1].value).toBe('UNOPAR');
      expect(PORTFOLIO_DATA.telemetry[1].label).toBe('Bacharelado em Sistemas de Informação');
      expect(PORTFOLIO_DATA.telemetry[2].sub).toBe('Ambientes de Missão Crítica em Saúde e Telecom');
      expect(PORTFOLIO_DATA.telemetry[3].sub).toContain('3x Oracle OCI (Infraestrutura e IA)');
      expect(PORTFOLIO_DATA.telemetry[3].sub).toContain('Magalu Cloud Fundamentos');
    });
  });

  describe('Projects (5 curated projects with merged CAP/ACID/BASE study)', () => {
    it('should have 5 projects including the unified CAP/ACID/BASE study with 2 GitHub repos and canvas diagram', () => {
      expect(PORTFOLIO_DATA.projects).toHaveLength(5);
      const capAcid = PORTFOLIO_DATA.projects.find((p) => p.id === 'cap-acid-base-lab');
      expect(capAcid).toBeDefined();
      expect(capAcid?.githubUrl).toBe('https://github.com/guilermiii/lab-CAP-flash-sale-chaos');
      expect(capAcid?.secondaryGithubUrl).toBe('https://github.com/guilermiii/ACID-lab-mini-ledger');
      expect(capAcid?.caseStudy.diagramUrl).toBe('/images/cap-acid-base-architecture.svg');
    });
  });

  describe('Unimed Experience & Consecutive Promotions', () => {
    const unimed = PORTFOLIO_DATA.experience.find((exp) => exp.company.includes('Unimed'));

    it('should exist and cover 1 year and 7 months', () => {
      expect(unimed).toBeDefined();
      expect(unimed?.period).toContain('02/2025 – 25/08/2026');
      expect(unimed?.period).toContain('1 ano 7 meses');
    });

    it('should have exactly 3 career steps (2 consecutive promotions + entry)', () => {
      expect(unimed?.promotions).toBeDefined();
      expect(unimed?.promotions?.length).toBe(3);

      const roles = unimed?.promotions?.map((p) => p.role);
      expect(roles).toEqual([
        'Analista de TI',
        'Analista de Infraestrutura de Redes',
        'Auxiliar de TI',
      ]);
    });

    it('should contain key metrics: Zabbix 7 LTS, 70% PC renewal & standardization, RPO 24h to 10m, and 24/7 hospital support', () => {
      const allHighlights = unimed?.promotions?.flatMap((p) => p.highlights).join(' ') || '';

      expect(allHighlights).toContain('Zabbix 7 LTS');
      expect(allHighlights).toContain('renovação e padronização de 70% de todo o parque de microcomputadores');
      expect(allHighlights).toContain('24 horas para 10 minutos');
      expect(allHighlights).toContain('Veeam Backup & Replication');
      expect(allHighlights).toContain('24/7');
      expect(allHighlights).toContain('140 hospitais');
      expect(allHighlights).not.toContain('Nginx');
    });
  });

  describe('Stratus Telecom Experience', () => {
    const stratus = PORTFOLIO_DATA.experience.find((exp) => exp.company.includes('Stratus'));

    it('should exist with period 03/2023 – 12/2024', () => {
      expect(stratus).toBeDefined();
      expect(stratus?.period).toContain('03/2023 – 12/2024');
      expect(stratus?.achievements?.length).toBeGreaterThan(0);
    });
  });

  describe('Official Certifications & Skill Badges Separation', () => {
    const certs = PORTFOLIO_DATA.certifications.filter((c) => c.type === 'certification');
    const badges = PORTFOLIO_DATA.certifications.filter((c) => c.type === 'skill_badge');

    it('should have 5 official certifications (LFCA, 3x Oracle OCI, Magalu Cloud Fundamentos)', () => {
      expect(certs.length).toBe(5);
      const codes = certs.map((c) => c.code);
      expect(codes).toContain('LF-2026');
      expect(codes).toContain('OCI-FA-2024');
      expect(codes).toContain('OCI-AI-2024');
      expect(codes).toContain('AGENTIC-AI-2024');
      expect(codes).toContain('MGC-FUND');
    });

    it('should have LFCA valid until 10/2028', () => {
      const lfca = certs.find((c) => c.code === 'LF-2026');
      expect(lfca).toBeDefined();
      expect(lfca?.validity).toContain('2028');
    });

    it('should have skill badges separated from official certifications', () => {
      expect(badges.length).toBeGreaterThan(0);
      badges.forEach((b) => {
        expect(b.type).toBe('skill_badge');
      });
    });
  });

  describe('Stack & Homelab Integrity', () => {
    it('should reflect cleaned Stack items and new Homelab tags', () => {
      const allSkillItems = PORTFOLIO_DATA.skills.flatMap((s) => s.items);
      expect(allSkillItems).toContain('Kubernetes (EKS/Kubeadm)');
      expect(allSkillItems).not.toContain('GitLab CI');
      expect(allSkillItems).not.toContain('Servidores Xeon X99 Bare-Metal');
      expect(allSkillItems).not.toContain('Toxiproxy / Chaos Eng');
      expect(allSkillItems).not.toContain('SLO / SLA / SLI');
      expect(allSkillItems).not.toContain('Post-Mortem');
      expect(PORTFOLIO_DATA.skills[3].items).toEqual(['Zabbix 7 LTS', 'Prometheus', 'Grafana']);

      expect(PORTFOLIO_DATA.homelab.network).toBe('');
      expect(PORTFOLIO_DATA.homelab.workloads).toEqual(
        expect.arrayContaining(['Ansible', 'Floci', 'ArgoCD', 'Jenkins', 'Prometheus', 'Linux'])
      );
    });
  });

  describe('Academic & Technical Education', () => {
    const unopar = PORTFOLIO_DATA.education.find((e) => e.id === 'unopar');
    const cefet = PORTFOLIO_DATA.education.find((e) => e.id === 'cefet');

    it('should have UNOPAR with expected completion in 1º semester of 2027', () => {
      expect(unopar).toBeDefined();
      expect(unopar?.status).toContain('2027');
      expect(unopar?.status).toContain('Último Período');
    });

    it('should have CEFET technical degree with 1.320 hours workload', () => {
      expect(cefet).toBeDefined();
      expect(cefet?.status).toBe('Concluído');
      expect(cefet?.details).toContain('1.320 horas');
    });
  });
});
