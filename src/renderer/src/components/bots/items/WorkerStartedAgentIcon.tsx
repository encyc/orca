// Lead icon for a "Worker started:" Activity row: shipped brand mark at 14px, two-letter monogram
// chip for unrecognized agent ids, and the play glyph when agent is absent or null.
import { Play } from 'lucide-react'
import { AgentIcon } from '@/components/agent/icons/AgentIcon'
import { agentTypeToIconAgent } from '../../../../../shared/agent-status/presentation/agent-type-icon-agent'
import { formatAgentTypeLabel } from '../../../../../shared/agent-status/presentation/agent-type-label'

function workerAgentMonogram(agent: string): string {
  const parts = agent
    .trim()
    .split(/[\s_-]+/)
    .map((part) => part.replace(/[^A-Za-z0-9]/g, ''))
    .filter(Boolean)
  if (parts.length >= 2) {
    return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase()
  }
  const word = parts[0] ?? ''
  return word.slice(0, 2).toUpperCase() || '?'
}

export function WorkerStartedAgentIcon({
  agent
}: {
  agent: string | null | undefined
}): React.JSX.Element {
  const trimmed = agent?.trim() || null
  if (!trimmed) {
    return (
      <span
        className="flex h-[18px] w-5 shrink-0 items-center justify-center text-muted-foreground"
        aria-hidden="true"
      >
        <Play className="size-3" />
      </span>
    )
  }
  const label = formatAgentTypeLabel(trimmed)
  const iconAgent = agentTypeToIconAgent(trimmed)
  return (
    <>
      <span
        className="flex h-[18px] w-5 shrink-0 items-center justify-center"
        title={label}
        aria-hidden="true"
      >
        {iconAgent ? (
          <AgentIcon agent={iconAgent} size={14} className="text-foreground" />
        ) : (
          <span className="inline-flex size-4 items-center justify-center rounded-[4px] bg-foreground/[0.08] text-[9px] leading-none font-semibold tracking-normal text-foreground">
            {workerAgentMonogram(trimmed)}
          </span>
        )}
      </span>
      <span className="sr-only">{label} </span>
    </>
  )
}
