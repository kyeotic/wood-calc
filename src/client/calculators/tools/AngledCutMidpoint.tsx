import { createMemo, createSignal, type JSX } from 'solid-js'

import { H3, Paragraph, Text, calloutStyle, cardStyle } from '../../components'
import FractionInput from '../components/FractionInput'
import {
  decimalToMeasurement,
  formatDecimal,
  formatMeasurement,
  toDecimal,
  type Measurement,
} from '../lib/fraction'

const ZERO: Measurement = { whole: 0, numerator: 0, denominator: 8 }

export default function AngledCutMidpoint(): JSX.Element {
  const [thickness, setThickness] = createSignal<Measurement>({ ...ZERO })
  const [width, setWidth] = createSignal<Measurement>({ ...ZERO })
  const [kerf, setKerf] = createSignal<Measurement>({ ...ZERO })

  const result = createMemo(() => {
    const a = toDecimal(thickness())
    const b = toDecimal(width())
    const larger = Math.max(a, b)
    const smaller = Math.min(a, b)
    return (larger - smaller - toDecimal(kerf())) / 2
  })

  return (
    <div class="flex flex-col gap-6">
      <div>
        <H3>Angled Cut Midpoint</H3>
        <Paragraph>
          <Text muted>
            Finds the offset from center for an angled cut, given material
            thickness, material width, and blade kerf.
          </Text>
        </Paragraph>
      </div>

      <div class={cardStyle('grid grid-cols-1 sm:grid-cols-3 gap-6')}>
        <FractionInput
          label="Material Thickness"
          value={thickness()}
          onChange={setThickness}
        />
        <FractionInput
          label="Material Width"
          value={width()}
          onChange={setWidth}
        />
        <FractionInput label="Blade Kerf" value={kerf()} onChange={setKerf} />
      </div>

      <div class={calloutStyle('info', 'p-4 flex flex-col gap-1 items-center')}>
        <Text muted>Offset from center</Text>
        <span class="text-4xl font-bold text-sky-900 dark:text-sky-200">
          {formatMeasurement(decimalToMeasurement(result()))}
        </span>
        <Text muted>{formatDecimal(result())}</Text>
      </div>
    </div>
  )
}
