import type { Step } from '../types'

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 13l4 4L19 7"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

interface StepIndicatorProps {
  steps: Step[]
}

export function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <ul className="ewallet-step-list">
      {steps.map((step) => (
        <li
          key={step.id}
          className={`ewallet-step${step.status === 'done' ? ' done' : ''}${step.status === 'current' ? ' current' : ''}`}
        >
          <span className="ewallet-step-num">
            {step.status === 'done' ? <CheckIcon /> : step.id}
          </span>
          <span className="ewallet-step-text">
            <strong>{step.title}</strong>
            <small>{step.subtitle}</small>
          </span>
        </li>
      ))}
    </ul>
  )
}
