import { defineAction } from 'astro:actions'
import { z } from 'astro:schema'



export const server = {
  // actions

  nextStep: defineAction({
    handler: async ({ request, locals }) => {
      const formData = await request.formData()
      const data = z.object({ step: z.number().min(0).max(3) }).parse({
        step: Number(formData.get('step')),
      })
      locals.session.data.onboardingStep = data.step + 1
      await locals.session.save()
      return { success: true, step: locals.session.data.onboardingStep }
    }
  })
}
