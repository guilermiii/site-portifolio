import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import ArticlesPage from './ArticlesPage';

describe('ArticlesPage', () => {
  it('renders the editorial articles index with all 4 deep-dive articles', () => {
    render(
      <MemoryRouter>
        <ArticlesPage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: /artigos\./i })).toBeInTheDocument();

    const readLinks = screen.getAllByRole('link', { name: /Ler Artigo Completo/i });
    expect(readLinks).toHaveLength(4);
    expect(readLinks.map((el) => el.getAttribute('href'))).toEqual([
      '/projetos/eks-express',
      '/projetos/iac-oci',
      '/projetos/monitoring-always-free-oci',
      '/projetos/nsse-iac',
    ]);
  });
});
