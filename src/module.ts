import { defineNuxtModule, addPlugin, createResolver, addImports } from '@nuxt/kit'
import type { GlobalStorageOptions } from '@erlihs/pinia-plugin-storage'

export interface ModuleOptions extends GlobalStorageOptions {
  /**
   * Enable the plugin
   * @default true
   */
  enabled?: boolean
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: '@erlihs/nuxt-pinia-plugin-storage',
    configKey: 'piniaPluginStorage',
    compatibility: {
      nuxt: '^3.0.0'
    }
  },
  defaults: {
    enabled: true
  },
  setup (options, nuxt) {
    if (!options.enabled) return

    const resolver = createResolver(import.meta.url)

    // Check if @pinia/nuxt is installed
    const hasPinia = nuxt.options.modules.some(
      (module) => 
        typeof module === 'string' && module.includes('@pinia/nuxt') ||
        Array.isArray(module) && module[0]?.includes('@pinia/nuxt')
    )

    if (!hasPinia) {
      console.warn(
        '@erlihs/nuxt-pinia-plugin-storage requires @pinia/nuxt to be installed and configured. ' +
        'Please add "@pinia/nuxt" to your nuxt.config.ts modules array.'
      )
    }

    // Register the plugin
    addPlugin({
      src: resolver.resolve('./runtime/plugin.client.ts'),
      mode: 'client'
    })

    // Add module options to runtime config
    nuxt.options.runtimeConfig.public.piniaPluginStorage = options

    // Add composables
    addImports({
      name: 'updateStorage',
      as: 'updateStorage',
      from: '@erlihs/pinia-plugin-storage'
    })
  }
})