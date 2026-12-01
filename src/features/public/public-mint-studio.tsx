import Link from 'next/link';
import { bnmRepository } from '@/lib/bnm/repository';
import { getWalletConnectionConfig, getRegistryReadConfig, listContractReadTargets } from '@/lib/bnm/mint-protocol-adapter';
import { getMintProtocolSnapshot } from '@/lib/bnm/protocol';

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300/80">{eyebrow}</p>
      <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h1>
      <p className="text-sm leading-7 text-slate-300 sm:text-base">{text}</p>
    </div>
  );
}

export function PublicMintStudio() {
  const contracts = bnmRepository.getMintProtocolContracts();
  const workstreams = bnmRepository.getMintProtocolWorkstreams();
  const snapshot = getMintProtocolSnapshot();
  const walletConfig = getWalletConnectionConfig();
  const registryConfig = getRegistryReadConfig();
  const contractTargets = listContractReadTargets();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_35%),linear-gradient(180deg,#020617_0%,#081120_45%,#020617_100%)] text-white">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-14 px-6 pb-20 pt-10 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-cyan-300">BNM Mint Studio</p>
            <p className="mt-2 text-sm text-slate-400">Polygon-first creator asset and token protocol slice</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10">
              Back to BNMv5
            </Link>
            <Link href="/superuser/mint-studio" className="rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">
              Founder workspace
            </Link>
          </div>
        </div>

        <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <SectionHeading
            eyebrow="Next upgrade"
            title="Mint Studio now shows protocol readiness, not just a future idea."
            text="The embedded Polygon starter is now backed by compile artifacts, an Amoy manifest template, and a manifest-driven app adapter scaffold. That gives BNMv5 a real next-upgrade state even before wallets, RPC credentials, and deployment secrets are plugged in."
          />

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-cyan-950/20">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Current readiness snapshot</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                `Forge: ${snapshot.forge.available ? 'available' : 'not installed on host'}`,
                `ABI artifacts: ${snapshot.artifacts.contractCount || 0} compiled contracts`,
                `Manifest source: ${snapshot.manifest.source}`,
                `Deployed addresses: ${snapshot.manifest.deployedCount}/${snapshot.manifest.contractCount}`,
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/8 bg-slate-950/60 px-4 py-4 text-sm text-slate-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-4">
          {contracts.map((contract) => (
            <article key={contract.id} className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl font-semibold text-white">{contract.name}</h2>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300">{contract.kind}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-300">{contract.summary}</p>
              <div className="mt-5 rounded-2xl border border-cyan-400/15 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                <div className="font-medium">Status: {contract.status.replaceAll('-', ' ')}</div>
                <div className="mt-1 text-cyan-50/80">Next: {contract.nextStep}</div>
              </div>
            </article>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Adapter scaffold</p>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p>Wallet config targets chain {walletConfig.chainId || 'pending'} with {walletConfig.walletProviders.join(', ')} reserved for the next pass.</p>
              <p>Registry reads are {registryConfig.ready ? 'ready to wire' : 'waiting on a deployed registry address'} and currently source addresses from <span className="text-white">{registryConfig.manifestSource}</span>.</p>
              <p>Contract reads are manifest-aware now, so the app can render deployment state before a full RPC client lands.</p>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Read target inventory</p>
            <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/8">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Contract</th>
                    <th className="px-4 py-3 font-medium">Address</th>
                    <th className="px-4 py-3 font-medium">State</th>
                  </tr>
                </thead>
                <tbody>
                  {contractTargets.map((contract) => (
                    <tr key={contract.name} className="border-t border-white/8">
                      <td className="px-4 py-4 align-top font-medium text-white">{contract.name}</td>
                      <td className="px-4 py-4 align-top text-xs text-slate-400">{contract.address}</td>
                      <td className="px-4 py-4 align-top capitalize">{contract.deployed ? 'deployed' : 'template only'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Execution path</p>
            <ol className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>1. Validate and compile the embedded starter from the root protocol scripts.</li>
              <li>2. Install Foundry on the execution host so the forge suite can run.</li>
              <li>3. Deploy to Polygon Amoy and render the live manifest into the repo.</li>
              <li>4. Replace manifest-only contract reads with live wallet + RPC wiring.</li>
            </ol>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8">
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">Upgrade checklist now modeled in-app</p>
            <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-white/8">
              <table className="min-w-full text-left text-sm text-slate-300">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-[0.22em] text-slate-400">
                  <tr>
                    <th className="px-4 py-3 font-medium">Workstream</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium">Proof</th>
                  </tr>
                </thead>
                <tbody>
                  {workstreams.map((workstream) => (
                    <tr key={workstream.id} className="border-t border-white/8">
                      <td className="px-4 py-4 align-top">
                        <div className="font-medium text-white">{workstream.label}</div>
                        <div className="mt-1 text-xs text-slate-400">{workstream.detail}</div>
                      </td>
                      <td className="px-4 py-4 align-top capitalize">{workstream.status.replaceAll('-', ' ')}</td>
                      <td className="px-4 py-4 align-top text-xs text-slate-400">{workstream.proof}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
