import { createContext, useContext, type ReactNode } from 'react'
import type { FormError } from '../utils/steps'

/**
 * Contract between a stepper form (a Categorization with
 * `options.variant: "stepper"`) and the application hosting it. The renderer
 * owns the steps; the application owns the buttons that submit the form, and
 * uses these callbacks to offer them only on the review step and to reveal
 * field errors once the trader has tried to move on.
 */
export interface FormStepState {
  /** Zero-based index of the step on screen; equals `count` on the review step. */
  step: number
  /** Number of form steps, not counting the review step. */
  count: number
  /** True on the final "Review and Submit" step. */
  last: boolean
}

export interface FormStepsContextValue {
  onStepChange?: (state: FormStepState) => void
  /**
   * The host's own buttons (Save as draft, and Submit on the last step),
   * shown in the stepper's footer between Back and Continue, so the form has
   * one row of actions instead of two.
   */
  actions?: ReactNode
  /** Continue was pressed on a step that still has errors. */
  onInvalidStep?: () => void
  /**
   * The host's own errors, shaped like AJV's, from checks JSON Forms doesn't
   * run. Continue counts them as it counts JSON Forms' errors, in what it
   * refuses, lists and notes as left to fix. The stepper doesn't show them on
   * the fields: a host that wants them there passes them to JSON Forms too,
   * such as through `additionalErrors` once Continue has been refused.
   */
  errors?: FormError[]
  /**
   * True while the host's checks haven't answered. Continue pressed meanwhile
   * waits, then moves on or is refused once it's false.
   */
  pending?: boolean
  /**
   * Entries a read-only stepper's contents list ends with, for other parts of
   * the host's page (such as a form to fill in below the one being read). Each
   * scrolls to the element with that id.
   */
  contentsLinks?: ContentsLink[]
}

export interface ContentsLink {
  label: string
  /** The id of the element on the page to scroll to. */
  targetId: string
}

export const FormStepsContext = createContext<FormStepsContextValue | null>(null)

export function useFormSteps(): FormStepsContextValue | null {
  return useContext(FormStepsContext)
}
