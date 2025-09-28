import { createPiniaPluginStorage } from '@erlihs/pinia-plugin-storage'
import type { GlobalStorageOptions } from '@erlihs/pinia-plugin-storage'

export default defineNuxtPlugin(() => {
  const { $pinia } = useNuxtApp()
  const config = useRuntimeConfig()
  
  // Get module options from runtime config
  const options = config.public.piniaPluginStorage as GlobalStorageOptions

  if ($pinia && process.client) {
    // Apply the storage plugin to Pinia
    $pinia.use(createPiniaPluginStorage(options))
  }
})