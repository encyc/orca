import { defineFixture } from '../../../component-fixtures/component-fixture'
import { fixtureCos } from '../../../component-fixtures/fixture-bot-panel'
import { makeTestBotItem } from '../../../../../shared/bots/bot-item.test-fixture'
import { BotItemActivityList } from './BotItemActivityList'

const AT = new Date(2026, 10, 20, 15, 56).getTime()
const bot = { ...fixtureCos, name: 'Release helper' }
const minutes = (n: number): number => AT + n * 60_000

const startedMixedItem = makeTestBotItem(1175, {
  title: 'Worker started row agent icons',
  owner: { botId: fixtureCos.id, name: 'Release helper' },
  status: 'working',
  links: [
    {
      kind: 'dispatch',
      ref: 'ctx_claude',
      latest: null,
      title:
        'Read-only investigation (no code changes, no PR). Goal: prove whether the worker tray holds its place after a reload.',
      agent: 'claude',
      state: 'working',
      host: null,
      startedAt: minutes(1),
      settledAt: null,
      report: null,
      pr: null
    },
    {
      kind: 'dispatch',
      ref: 'ctx_codex',
      latest: null,
      title:
        'Fix the flaky bridge test in supercalifragilisticexpialidocious_worker_dispatch_table',
      agent: 'codex',
      state: 'working',
      host: null,
      startedAt: minutes(2),
      settledAt: null,
      report: null,
      pr: null
    },
    {
      kind: 'dispatch',
      ref: 'ctx_antigravity',
      latest: null,
      title: 'Triage the new issues',
      agent: 'antigravity',
      state: 'working',
      host: null,
      startedAt: minutes(3),
      settledAt: null,
      report: null,
      pr: null
    },
    {
      kind: 'dispatch',
      ref: 'ctx_opencode',
      latest: null,
      title: 'Verify OpenCode session restore',
      agent: 'opencode',
      state: 'working',
      host: null,
      startedAt: minutes(4),
      settledAt: null,
      report: null,
      pr: null
    },
    {
      kind: 'dispatch',
      ref: 'ctx_custom',
      latest: null,
      title: 'Run custom agent fallback check',
      agent: 'future-agent',
      state: 'working',
      host: null,
      startedAt: minutes(5),
      settledAt: null,
      report: null,
      pr: null
    },
    {
      kind: 'dispatch',
      ref: 'ctx_legacy',
      latest: null,
      title: 'Older host row with no agent id',
      state: 'working',
      host: null,
      startedAt: minutes(6),
      settledAt: null,
      report: null,
      pr: null
    }
  ]
})

export const narrow = defineFixture({
  width: 300,
  render: () => (
    <div className="bg-sidebar px-3.5 py-3">
      <BotItemActivityList bot={bot} item={startedMixedItem} events={[]} />
    </div>
  )
})

export const standard = defineFixture({
  width: 416,
  render: () => (
    <div className="bg-sidebar px-3.5 py-3">
      <BotItemActivityList bot={bot} item={startedMixedItem} events={[]} />
    </div>
  )
})

const manyStartedItem = makeTestBotItem(1176, {
  title: 'Twenty-plus started rows',
  owner: { botId: fixtureCos.id, name: 'Release helper' },
  status: 'working',
  links: Array.from({ length: 24 }, (_, index) => {
    const agents = ['claude', 'codex', 'antigravity', 'opencode', 'future-agent', null]
    return {
      kind: 'dispatch' as const,
      ref: `ctx_many_${index}`,
      latest: null,
      title: `Worker run #${index + 1}`,
      agent: agents[index % agents.length],
      state: 'working' as const,
      host: null,
      startedAt: minutes(index + 1),
      settledAt: null,
      report: null,
      pr: null
    }
  })
})

export const manyNarrow = defineFixture({
  width: 300,
  render: () => (
    <div className="scrollbar-sleek h-[420px] overflow-y-auto bg-sidebar px-3.5 py-3">
      <BotItemActivityList bot={bot} item={manyStartedItem} events={[]} />
    </div>
  )
})
