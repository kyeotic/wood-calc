import { createSignal, For, type JSX } from 'solid-js'
import clsx from 'clsx'

import { Button, Label, Text, fieldStyle } from '../../components'
import type { Measurement } from '../lib/fraction'

const GRANULARITIES = [2, 4, 8, 16] as const

export default function FractionInput(props: {
  label: string
  value: Measurement
  onChange: (m: Measurement) => void
}): JSX.Element {
  const [granularity, setGranularity] = createSignal<
    (typeof GRANULARITIES)[number]
  >(
    GRANULARITIES.includes(
      props.value.denominator as (typeof GRANULARITIES)[number],
    )
      ? (props.value.denominator as (typeof GRANULARITIES)[number])
      : 8,
  )

  function setWhole(whole: number) {
    props.onChange({
      ...props.value,
      whole: Number.isFinite(whole) ? whole : 0,
    })
  }

  function selectGranularity(denominator: (typeof GRANULARITIES)[number]) {
    const scale = denominator / granularity()
    const numerator = Math.round(props.value.numerator * scale)
    setGranularity(denominator)
    props.onChange({ ...props.value, numerator, denominator })
  }

  function selectFraction(numerator: number) {
    props.onChange({ ...props.value, numerator, denominator: granularity() })
  }

  return (
    <div class="flex flex-col gap-2">
      <Label>{props.label}</Label>

      <div class="flex items-center gap-2">
        <input
          type="number"
          inputmode="numeric"
          class={fieldStyle('w-20')}
          value={props.value.whole}
          onInput={(e) => setWhole(e.currentTarget.valueAsNumber)}
        />
        <Text muted>whole inches</Text>
      </div>

      <div class="flex flex-col gap-1">
        <Text muted>Fraction precision</Text>
        <div class="flex gap-2">
          <For each={GRANULARITIES}>
            {(denominator) => (
              <Button
                type="button"
                small
                variant={granularity() === denominator ? 'primary' : 'default'}
                onclick={() => selectGranularity(denominator)}
              >
                1/{denominator}
              </Button>
            )}
          </For>
        </div>
      </div>

      <div class="flex flex-col gap-1">
        <Text muted>+ {granularity()}ths</Text>
        <div class="flex flex-wrap gap-1">
          <For each={Array.from({ length: granularity() }, (_, i) => i)}>
            {(numerator) => {
              const isSelected = () => props.value.numerator === numerator
              return (
                <button
                  type="button"
                  class={clsx(
                    'rounded-sm px-2 py-1 text-xs font-bold min-w-12',
                    isSelected()
                      ? 'bg-green-600 text-white dark:bg-green-500'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600',
                  )}
                  onclick={() => selectFraction(numerator)}
                >
                  {numerator === 0 ? '0' : `${numerator}/${granularity()}`}
                </button>
              )
            }}
          </For>
        </div>
      </div>
    </div>
  )
}
