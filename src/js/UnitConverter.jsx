import { useState } from 'react'

const conversions = [
  { from: 'kilometers', to: 'miles', convert: (n) => n / 1.609344 },
  { from: 'miles', to: 'kilometers', convert: (n) => n * 1.609344 },
  { from: 'centimeters', to: 'inches', convert: (n) => n / 2.54 },
  { from: 'inches', to: 'centimeters', convert: (n) => n * 2.54 },
  { from: 'kilograms', to: 'pounds', convert: (n) => n / 0.45359237 },
  { from: 'pounds', to: 'kilograms', convert: (n) => n * 0.45359237 },
  { from: 'celsius', to: 'fahrenheit', convert: (n) => (n * 9) / 5 + 32 },
  { from: 'fahrenheit', to: 'celsius', convert: (n) => ((n - 32) * 5) / 9 },
]

export default function UnitConverter() {
  const [amount, setAmount] = useState('10')
  const [index, setIndex] = useState(0)

  const { from, to, convert } = conversions[index]
  const result = convert(Number(amount)).toLocaleString('en-US', { maximumFractionDigits: 3 })

  return (
    <>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          amount
          <input
            type="number"
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
          />
        </label>
        <label>
          convert
          <select value={index} onChange={(event) => setIndex(Number(event.target.value))}>
            {conversions.map((conversion, i) => (
              <option key={i} value={i}>
                {conversion.from} to {conversion.to}
              </option>
            ))}
          </select>
        </label>
      </form>
      {amount !== '' && (
        <p className="big">
          {amount} {from} = {result} {to}
        </p>
      )}
    </>
  )
}
