import { createSignal, For, type Component, type JSX } from 'solid-js'
import { Dynamic } from 'solid-js/web'
import clsx from 'clsx'

import AngledCutMidpoint from './tools/AngledCutMidpoint'

interface Tool {
  id: string
  title: string
  component: Component
}

const TOOLS: Tool[] = [
  {
    id: 'angled-cut-midpoint',
    title: 'Angled Cut Midpoint',
    component: AngledCutMidpoint,
  },
]

export default function CalculatorsPage(): JSX.Element {
  const [activeId, setActiveId] = createSignal(TOOLS[0].id)
  const active = () => TOOLS.find((tool) => tool.id === activeId()) ?? TOOLS[0]

  return (
    <div class="flex flex-col gap-6 w-full">
      <div class="flex gap-2 border-b border-gray-200 dark:border-gray-700">
        <For each={TOOLS}>
          {(tool) => (
            <button
              type="button"
              class={clsx(
                'px-4 py-2 font-bold text-sm border-b-2 -mb-px',
                activeId() === tool.id
                  ? 'border-sky-600 text-sky-700 dark:border-sky-400 dark:text-sky-300'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200',
              )}
              onclick={() => setActiveId(tool.id)}
            >
              {tool.title}
            </button>
          )}
        </For>
      </div>

      <Dynamic component={active().component} />
    </div>
  )
}
