import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Sparkles, CornerDownLeft, RotateCcw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { UI_STRINGS } from '../data/i18n';

interface HistoryItem {
  command: string;
  output: React.ReactNode;
}

function renderFastfetchOutput() {
  const { profile, homelab, telemetry } = PORTFOLIO_DATA;
  return (
    <div className="space-y-1 font-mono text-xs">
      <div className="text-emerald-400 font-bold">{profile.handle}@oci-bastion</div>
      <div className="text-slate-500">----------------------</div>
      <div>
        <span className="text-sky-400">OS:</span> Linux (Debian 12 / Alpine 3.20 / Fedora)
      </div>
      <div>
        <span className="text-sky-400">Cloud &amp; Lab:</span> AWS EKS • OCI OKE ARM64 • {homelab.server} ({homelab.hypervisor})
      </div>
      <div>
        <span className="text-sky-400">Roles:</span> {profile.title}
      </div>
      <div>
        <span className="text-sky-400">Homelab:</span> {homelab.cpu} ({homelab.cpuDetails}) • {homelab.ram}
      </div>
      <div>
        <span className="text-sky-400">Projetos:</span> {PORTFOLIO_DATA.projects.length} repositórios públicos auditados no GitHub
      </div>
      <div>
        <span className="text-sky-400">Credenciais:</span> {profile.credlyTotalBadges} badges no Credly (LFCA, OCI, GCP K8s, Cisco)
      </div>
      <div>
        <span className="text-sky-400">Métricas:</span> {telemetry.map((t) => `${t.label}: ${t.value}`).join(' • ')}
      </div>
      <div className="text-slate-400 pt-1">
        Digite <span className="text-emerald-400">help</span> para ver a lista de comandos interativos.
      </div>
    </div>
  );
}

export default function InteractiveTerminal() {
  const { lang } = useLanguage();
  const t = UI_STRINGS[lang].terminal;
  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      command: 'fastfetch',
      output: renderFastfetchOutput(),
    },
  ]);

  const [commandIndex, setCommandIndex] = useState(-1);
  const commandHistoryRef = useRef<string[]>(['fastfetch']);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;

    commandHistoryRef.current.push(trimmed);
    setCommandIndex(-1);

    const parts = trimmed.split(/\s+/);
    const mainCmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ').toLowerCase();

    let output: React.ReactNode = null;

    switch (mainCmd) {
      case 'help':
      case '?':
        output = (
          <div className="space-y-1 text-xs font-mono text-slate-300">
            <div className="text-emerald-400 font-bold mb-1">Comandos Disponíveis:</div>
            <div><span className="text-sky-400 w-36 inline-block">fastfetch</span> : Exibe resumo e telemetria do perfil</div>
            <div><span className="text-sky-400 w-36 inline-block">homelab</span> : Exibe hardware e workloads do Homelab</div>
            <div><span className="text-sky-400 w-36 inline-block">kubectl get nodes</span> : Lista os nós do cluster Kubernetes</div>
            <div><span className="text-sky-400 w-36 inline-block">kubectl get pods</span> : Lista pods de produção e observabilidade</div>
            <div><span className="text-sky-400 w-36 inline-block">docker ps</span> : Lista contêineres em execução</div>
            <div><span className="text-sky-400 w-36 inline-block">terraform plan</span> : Simula validação declarativa IaC</div>
            <div><span className="text-sky-400 w-36 inline-block">projects</span> : Lista projetos reais do GitHub</div>
            <div><span className="text-sky-400 w-36 inline-block">skills</span> : Exibe matriz de competências</div>
            <div><span className="text-sky-400 w-36 inline-block">certifications</span> : Lista certificações e badges</div>
            <div><span className="text-sky-400 w-36 inline-block">cat cv</span> : Exibe resumo executivo do currículo</div>
            <div><span className="text-sky-400 w-36 inline-block">whoami</span> : Exibe identidade do profissional</div>
            <div><span className="text-sky-400 w-36 inline-block">clear</span> : Limpa o terminal</div>
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'whoami':
        output = (
          <div className="text-xs font-mono text-slate-300 space-y-1">
            <div>
              <span className="text-emerald-400 font-bold">{PORTFOLIO_DATA.profile.name}</span> (@{PORTFOLIO_DATA.profile.handle}) — {PORTFOLIO_DATA.profile.title}
            </div>
            <div className="text-slate-400">{PORTFOLIO_DATA.profile.location}</div>
          </div>
        );
        break;

      case 'fastfetch':
      case 'neofetch':
        output = renderFastfetchOutput();
        break;

      case 'homelab': {
        const { homelab } = PORTFOLIO_DATA;
        output = (
          <div className="space-y-1.5 text-xs font-mono text-slate-300">
            <div className="text-emerald-400 font-bold">{homelab.server} ({homelab.hypervisor})</div>
            <div className="text-slate-500">--------------------------------------------------</div>
            <div><span className="text-sky-400 w-28 inline-block">Placa-Mãe:</span> {homelab.motherboard}</div>
            <div><span className="text-sky-400 w-28 inline-block">Processador:</span> {homelab.cpu} ({homelab.cpuDetails})</div>
            <div><span className="text-sky-400 w-28 inline-block">Memória RAM:</span> {homelab.ram} ({homelab.ramDetails})</div>
            <div><span className="text-sky-400 w-28 inline-block">Hypervisor:</span> {homelab.hypervisor} — {homelab.hypervisorDetails}</div>
            <div><span className="text-sky-400 w-28 inline-block">Rede Virtual:</span> {homelab.network}</div>
            <div><span className="text-sky-400 w-28 inline-block">Workloads:</span> {homelab.workloads.join(', ')}</div>
            <div className="text-emerald-400/90 pt-1">
              <span className="font-semibold">Propósito:</span> {homelab.purpose}
            </div>
          </div>
        );
        break;
      }

      case 'kubectl':
        if (args.includes('get nodes')) {
          output = (
            <div className="text-xs font-mono text-slate-300 whitespace-pre overflow-x-auto">
              <div className="text-slate-400">NAME             STATUS   ROLES           AGE    VERSION   INTERNAL-IP    OS-IMAGE</div>
              <div className="text-emerald-400">oci-arm-master   Ready    control-plane   180d   v1.31.2   10.0.10.12    Ubuntu 24.04 (aarch64)</div>
              <div className="text-emerald-400">oci-arm-worker1  Ready    worker          180d   v1.31.2   10.0.10.15    Ubuntu 24.04 (aarch64)</div>
              <div className="text-emerald-400">eks-karpenter-01 Ready    worker          42d    v1.35.0   10.0.2.41     Bottlerocket (x86_64)</div>
            </div>
          );
        } else if (args.includes('get pods')) {
          output = (
            <div className="text-xs font-mono text-slate-300 whitespace-pre overflow-x-auto">
              <div className="text-slate-400">NAMESPACE     NAME                               READY   STATUS    RESTARTS   AGE</div>
              <div className="text-emerald-300">production    oci-monitor-frontend-77f6b9-4x2kl  1/1     Running   0          41m</div>
              <div className="text-emerald-300">production    oci-monitor-fastapi-5c9df-8z9pm    1/1     Running   0          41m</div>
              <div className="text-emerald-300">production    redis-cache-cluster-0              1/1     Running   0          41m</div>
              <div className="text-emerald-300">monitoring    prometheus-server-85cd9-2vmnx      1/1     Running   0          41m</div>
              <div className="text-emerald-300">kube-system   karpenter-controller-6bbd7-pl99s   1/1     Running   0          12d</div>
            </div>
          );
        } else {
          output = (
            <div className="text-xs font-mono text-yellow-400">
              Uso sugerido: <span className="text-emerald-400">kubectl get nodes</span> ou{' '}
              <span className="text-emerald-400">kubectl get pods</span>
            </div>
          );
        }
        break;

      case 'docker':
        if (args.includes('ps')) {
          output = (
            <div className="text-xs font-mono text-slate-300 whitespace-pre overflow-x-auto">
              <div className="text-slate-400">CONTAINER ID   IMAGE                                     STATUS         PORTS                    NAMES</div>
              <div className="text-sky-300">612d431969c3   prom/prometheus:latest                    Up 45 mins     0.0.0.0:9090-&gt;9090/tcp   oci-prometheus</div>
              <div className="text-sky-300">b2cc1214353a   devguina/site-portifolio:latest           Up 45 mins     0.0.0.0:8080-&gt;80/tcp     portfolio-nginx</div>
              <div className="text-sky-300">78b22dd8cac2   always-free-monitoring-backend            Up 45 mins     0.0.0.0:8000-&gt;8000/tcp   oci-backend</div>
              <div className="text-sky-300">08b6696943d0   redis:7-alpine                            Up 45 mins     6379/tcp                 oci-redis</div>
            </div>
          );
        } else {
          output = <div className="text-xs font-mono text-yellow-400">Tente executar: docker ps</div>;
        }
        break;

      case 'terraform':
        output = (
          <div className="text-xs font-mono space-y-1">
            <div className="text-slate-400">Initializing remote backend... S3 State Lock (use_lockfile = true) active.</div>
            <div className="text-slate-400">Refreshing state... [id=module.eks.aws_eks_cluster.main]</div>
            <div className="text-emerald-400 font-bold pt-1">
              No changes. Your infrastructure matches the declarative configuration.
            </div>
            <div className="text-slate-300">Plan: 0 to add, 0 to change, 0 to destroy.</div>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2 text-xs font-mono">
            <div className="text-emerald-400 font-bold">Repositórios de Destaque ({PORTFOLIO_DATA.projects.length}):</div>
            {PORTFOLIO_DATA.projects.map((p) => (
              <div key={p.id} className="border-l-2 border-emerald-500/40 pl-2">
                <div className="text-slate-200 font-bold">{p.title}</div>
                <div className="text-slate-400">{p.description}</div>
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-sky-400 underline hover:text-sky-300">
                  {p.githubUrl}
                </a>
              </div>
            ))}
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2 text-xs font-mono">
            <div className="text-emerald-400 font-bold">Matriz de Competências:</div>
            {PORTFOLIO_DATA.skills.map((s) => (
              <div key={s.category}>
                <span className="text-sky-400 font-bold">{s.category}:</span>{' '}
                <span className="text-slate-300">{s.items.join(' • ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'certifications': {
        const official = PORTFOLIO_DATA.certifications.filter((c) => c.type === 'certification');
        const badges = PORTFOLIO_DATA.certifications.filter((c) => c.type === 'skill_badge');

        output = (
          <div className="space-y-3 text-xs font-mono">
            <div>
              <div className="text-emerald-400 font-bold mb-1">Certificações Oficiais da Indústria ({official.length}):</div>
              <div className="space-y-1 pl-2 border-l border-emerald-500/30">
                {official.map((c) => (
                  <div key={c.id} className="text-slate-300">
                    <span className="text-emerald-400 font-bold">[{c.issuer}]</span> {c.title}{' '}
                    <span className="text-slate-500">({c.date})</span>
                    {c.validity && <span className="text-emerald-300 text-[11px] ml-1.5">• {c.validity}</span>}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="text-sky-400 font-bold mb-1">Skill Badges &amp; Laboratórios Práticos ({badges.length}):</div>
              <div className="space-y-1 pl-2 border-l border-sky-500/30">
                {badges.map((b) => (
                  <div key={b.id} className="text-slate-300">
                    <span className="text-sky-400 font-bold">[{b.issuer}]</span> {b.title}{' '}
                    <span className="text-slate-500">({b.date})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
        break;
      }

      case 'cat':
        if (args.includes('cv') || args.includes('resume')) {
          const { profile, education } = PORTFOLIO_DATA;
          output = (
            <div className="text-xs font-mono space-y-1 text-slate-300">
              <div className="text-emerald-400 font-bold">{profile.fullName.toUpperCase()} — CURRÍCULO EXECUTIVO</div>
              <div>Cargo: {profile.title}</div>
              <div>Localização: {profile.location}</div>
              <div>Contato: {profile.email} • GitHub: {profile.handle}</div>
              <div>
                Formação: {education.map((e) => `${e.degree} (${e.institution})`).join(' | ')}
              </div>
              <div className="text-slate-400 pt-1">{profile.bio}</div>
              <div className="pt-1">
                <a
                  href={profile.resumePdf}
                  download="curriculo-guilherme-souza.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="text-emerald-400 underline hover:text-emerald-300 font-semibold"
                >
                  Baixar versão completa em PDF (ABNT)
                </a>
              </div>
            </div>
          );
        } else {
          output = <div className="text-xs font-mono text-yellow-400">Tente: cat cv</div>;
        }
        break;

      default:
        output = (
          <div className="text-xs font-mono text-red-400">
            Comando não reconhecido: &apos;{trimmed}&apos;. Digite <span className="text-emerald-400 font-bold">help</span> para ver os comandos válidos.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: trimmed, output }]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistoryRef.current.length > 0) {
        const nextIdx = commandIndex === -1 ? commandHistoryRef.current.length - 1 : Math.max(0, commandIndex - 1);
        setCommandIndex(nextIdx);
        setInputVal(commandHistoryRef.current[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandIndex !== -1) {
        const nextIdx = commandIndex + 1;
        if (nextIdx < commandHistoryRef.current.length) {
          setCommandIndex(nextIdx);
          setInputVal(commandHistoryRef.current[nextIdx]);
        } else {
          setCommandIndex(-1);
          setInputVal('');
        }
      }
    }
  };

  const quickCommands = [
    'help',
    'fastfetch',
    'homelab',
    'kubectl get nodes',
    'docker ps',
    'terraform plan',
    'projects',
    'skills',
    'cat cv',
    'clear',
  ];

  return (
    <section id="terminal" className="py-16 border-t border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/30 mb-2">
              <TerminalIcon className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
              {t.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setHistory([{ command: 'fastfetch', output: renderFastfetchOutput() }]);
              setInputVal('');
            }}
            className="min-h-[42px] inline-flex items-center space-x-1.5 text-xs font-mono px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white shadow-sm transition w-fit"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>{t.reset}</span>
          </button>
        </div>

        {/* Quick Command Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-[11px] font-mono text-slate-500 flex items-center space-x-1 mr-1">
            <Sparkles className="w-3 h-3 text-amber-500 dark:text-amber-400" />
            <span>{t.quickActions}</span>
          </span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => executeCommand(cmd)}
              className="min-h-[36px] px-2.5 py-1 rounded-lg text-xs font-mono bg-white dark:bg-slate-900/90 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 shadow-sm transition"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Window Box */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="rounded-2xl border border-slate-300 dark:border-slate-800 bg-[#070b12] shadow-2xl overflow-hidden cursor-text"
        >
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="ml-2 text-xs font-mono text-slate-400">
                {PORTFOLIO_DATA.profile.handle}@oci-bastion:~ (zsh)
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-500 hidden sm:block">
              UTF-8 • aarch64 • session #0412
            </div>
          </div>

          <div
            ref={terminalBodyRef}
            className="p-4 sm:p-6 min-h-[340px] max-h-[480px] overflow-y-auto space-y-4 font-mono text-xs sm:text-sm"
          >
            {history.map((item, idx) => (
              <div key={`${item.command}-${idx}`} className="space-y-2">
                <div className="flex items-center space-x-2 text-slate-200">
                  <span className="text-emerald-400 font-bold">{PORTFOLIO_DATA.profile.handle}@oci-bastion:~$</span>
                  <span className="text-white">{item.command}</span>
                </div>
                <div className="text-slate-300 pl-4">{item.output}</div>
              </div>
            ))}

            <div className="flex items-center space-x-2 pt-1">
              <span className="text-emerald-400 font-bold whitespace-nowrap">
                {PORTFOLIO_DATA.profile.handle}@oci-bastion:~$
              </span>
              <div className="relative flex-1 flex items-center">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  aria-label="Campo de comando do terminal interativo"
                  placeholder={t.placeholder}
                  className="w-full bg-transparent text-white font-mono text-xs sm:text-sm outline-none border-none focus:ring-0 p-0 placeholder-slate-600"
                  autoCapitalize="none"
                  autoComplete="off"
                  spellCheck="false"
                />
                <button
                  type="button"
                  onClick={() => executeCommand(inputVal)}
                  aria-label="Executar comando"
                  className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center text-slate-500 hover:text-emerald-400 transition"
                >
                  <CornerDownLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
