# Pendências & Próximos Passos do Portfólio

Lista atualizada após as implementações de **Dark Mode default**, **suporte bilíngue PT-BR / EN**, **formulário de contato**, **contador de 13 badges no Credly** e **redesenho dos cards de impacto**:

## Concluídos
- [x] Foto profissional editada e otimizada (`.webp` + `.jpg`)
- [x] Dark Mode como tema padrão
- [x] Suporte completo a idioma **PT-BR / EN** com toggle na Navbar
- [x] Formulário de contato com validação e fallback automático para `mailto:`
- [x] Contador do Credly atualizado para **13 badges no total**
- [x] Remoção do card `Provedores Hospitalares` e redesenho dos 3 cards de impacto

## Pendentes (Opcionais / Dependem de Dados Externos)
- [ ] **Endpoint de API para envio silencioso do formulário (opcional):**
  - O formulário já funciona abrindo o cliente de e-mail preenchido. Se quiser envio direto sem abrir o app de e-mail, basta criar uma conta gratuita no **Formspree** ou **Web3Forms** e configurar `VITE_CONTACT_ENDPOINT=<sua-url>` no build.
- [ ] **Confirmar acessibilidade pública da URL `/edit/badges/credly`:**
  - Testar `https://www.credly.com/users/guilherme-souza.97d0f101/edit/badges/credly` em aba anônima; se pedir login, trocar para a URL pública sem `/edit/`.
- [ ] **Cadastrar os outros 4 badges do Credly no portfólio (opcional):**
  - O contador já mostra **13 badges no total**; atualmente 9 estão listados em cards detalhados. Se quiser listar os outros 4 como cards individuais, basta enviar os títulos/emissores.
- [ ] **Links adicionais no portfólio (opcional):**
  - Informar se deseja incluir **WhatsApp profissional**, **Docker Hub** (`https://hub.docker.com/u/devguina`) ou **Blog / Artigos**.
- [ ] **Atualizar PDF do currículo (`public/docs/curriculo-guilherme.pdf`):**
  - Caso queira adicionar `EKS Express` e `Mini Ledger` também no PDF ABNT em `scripts/curriculo_abnt.html`.
