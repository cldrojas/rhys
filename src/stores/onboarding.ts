import { atom, map } from 'nanostores'

const index = atom(0)
export const onboardingStep = map({
  title: 'Welcome',
  text: "Let's get started!",
  button: 'Next'
})
export const onboardingCompleted = atom(false)
const steps = [
  { title: 'Welcome', text: "Let's get started!", button: 'Continue' },
  { title: 'Profile Setup', text: 'Set up your profile', button: 'Next' },
  { title: 'Preferences', text: 'Choose your preferences', button: 'Last one' },
  { title: 'Finish', text: "You're all set!", button: 'Complete' }
]
function completeOnboarding() {
  onboardingCompleted.set(true)
}

export const nextStep = () => {
  console.log(
    `[nextStep] Current index: ${index.get()}, total steps: ${steps.length}`
  )
  if (index.get() === steps.length - 1) {
    completeOnboarding()
    return
  }
  index.set(index.get() + 1)
  onboardingStep.set(steps[index.get()])
}

export const prevStep = () => {
  onboardingStep.set(steps[index.get() + 1])
}
