import { AdminPage } from '@/components/bnm/admin-page';
import { InfoStrip } from '@/components/bnm/admin-widgets';
import { bnmRepository } from '@/lib/bnm/repository';
import { getWalletConnectionConfig, getRegistryReadConfig, listContractReadTargets } from '@/lib/bnm/mint-protocol-adapter';
import { getMintProtocolSnapshot } from '@/lib/bnm/protocol';

export function MintStudioAdmin() {
  const contracts = bnmRepository.getMintProtocolContracts();
  const workstreams = bnmRepository.getMintProtocolWorkstreams();
  const snapshot = getMintProtocolSnapshot();
  const walletConfig = getWalletConnectionConfig();
  const registryConfig = getRegistryReadConfig();
  const contractTargets = listContractReadTargets();

  const readiness = [
    { label: 'Contracts modeled', value: `${contracts.length} surfaces` },
    { label: 'ABI artifacts', value: snapshot.artifacts.exists ? `${snapshot.artifacts.contractCount} compiled` : 'missing' },
    { label: 'Manifest source', value: snapshot.manifest.source },
    { label: 'Forge host status', value: snapshot.forge.available ? 'available' : 'still needed' },
  ];

  return (
    <AdminPage
      eyebrow="Mint Studio"
      title="Polygon protocol slice is scaffolded through deployment prep"
      intro="This next pass moved the embedded starter from a visible route into a more operational state: compile artifacts can be generated locally, Amoy manifest/env scaffolding is checked in, and the app now reads protocol readiness from the workspace instead of only describing it."
      highlights={<InfoStrip items={readiness.map((item) => `${item.label}: ${item.value}`)} />}
      cards={[
        {
          title: 'Workspace validated',
          body: 'The protocol package now has validation, compile, and manifest-render scripts so the Amoy handoff is easier to execute consistently from the repo root.',
          meta: 'Operational',
        },
        {
          title: 'Deployment prep hardened',
          body: 'Amoy template files, env examples, and deployment notes are now checked in for the Foundry pass that follows once secrets are available.',
          meta: 'Ready next',
        },
        {
          title: 'Adapter scaffold added',
          body: 'The app has a manifest-driven adapter layer for wallet config, registry discovery, and contract read targets, even before a live RPC client is introduced.',
          meta: 'Integrated',
        },
        {
          title: 'Forge still blocks full test proof',
          body: 'The host can compile with solc and validate the workspace today, but Foundry is still required to run the included forge test suite and deployment script.',
          meta: 'Known blocker',
        },
      ]}
      table={{
        columns: ['Contract', 'Kind', 'Status', 'Next step'],
        rows: contracts.map((contract) => [contract.name, contract.kind, contract.status, contract.nextStep]),
      }}
      footer={
        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">Protocol runtime snapshot</h3>
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-white/8 bg-slate-950/50 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Manifest</p>
                <p className="mt-2">{snapshot.manifest.network} / chain {snapshot.manifest.chainId}</p>
                <p className="mt-1">Source: {snapshot.manifest.source}</p>
                <p className="mt-1">Deployed addresses: {snapshot.manifest.deployedCount}/{snapshot.manifest.contractCount}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-slate-950/50 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Adapter</p>
                <p className="mt-2">Wallet config: {walletConfig.ready ? 'ready to wire' : 'waiting on live RPC + deployed contracts'}</p>
                <p className="mt-1">Registry reads: {registryConfig.ready ? registryConfig.registryAddress : 'registry not deployed yet'}</p>
                <p className="mt-1">Contract read mode: {snapshot.adapter.contractReads}</p>
              </div>
              <div className="rounded-2xl border border-white/8 bg-slate-950/50 p-4 text-sm text-slate-300">
                <p className="font-medium text-white">Environment hooks</p>
                <div className="mt-2 space-y-1 text-xs text-slate-400">
                  {snapshot.environment.map((entry) => (
                    <p key={entry.key}>
                      {entry.key}: <span className="text-slate-200">{entry.present ? entry.value : 'not set'}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6">
            <h3 className="text-xl font-semibold text-white">What should come next</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li>Install Foundry on the execution host and run `forge build` + `forge test -vvv`.</li>
              <li>Deploy the four Amoy contracts, then render `deployments/amoy/deployment-manifest.json` from real addresses.</li>
              <li>Swap the manifest-only read scaffold for live RPC reads against these targets:</li>
            </ul>
            <div className="mt-4 space-y-2 rounded-2xl border border-white/8 bg-slate-950/50 p-4 text-xs text-slate-400">
              {contractTargets.map((contract) => (
                <div key={contract.name} className="flex items-start justify-between gap-4">
                  <span className="text-slate-200">{contract.name}</span>
                  <span>{contract.address}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-300">
              Ready for Amoy deployment pass: <span className="font-semibold text-white">{snapshot.readyForAmoyDeployment ? 'yes' : 'not yet'}</span>
            </p>
          </div>

          <div className="rounded-[1.75rem] border border-white/10 bg-white/[0.04] p-6 xl:col-span-2">
            <h3 className="text-xl font-semibold text-white">Upgrade workstreams</h3>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              {workstreams.map((workstream) => (
                <div key={workstream.id} className="rounded-2xl border border-white/8 bg-slate-950/50 p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-white">{workstream.label}</p>
                      <p className="mt-1 text-sm leading-6 text-slate-300">{workstream.detail}</p>
                    </div>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-xs capitalize text-slate-300">
                      {workstream.status.replaceAll('-', ' ')}
                    </span>
                  </div>
                  <p className="mt-3 text-xs text-slate-400">Proof: {workstream.proof}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      }
    />
  );
}
