<template>
  <div class="container">
    <h1>@erlihs/nuxt-pinia-plugin-storage Demo</h1>
    
    <div class="demo-section">
      <div class="card">
        <h2>Counter Store (localStorage)</h2>
        <p>This counter persists in localStorage. Try refreshing the page!</p>
        
        <div class="counter-controls">
          <button @click="counterStore.decrement()" class="btn btn-red">-</button>
          <span class="counter-value">{{ counterStore.count }}</span>
          <button @click="counterStore.increment()" class="btn btn-green">+</button>
        </div>
        
        <div class="button-group">
          <button @click="counterStore.reset()" class="btn btn-gray">Reset</button>
          <button @click="reloadPage" class="btn btn-blue">Reload Page</button>
        </div>
      </div>

      <div class="info-card">
        <h3>Storage Information</h3>
        <p>Open DevTools and check the Application/Storage tab to see the persisted data in localStorage.</p>
        <p>Storage key: <code>playground-app:counter</code></p>
      </div>

      <div class="features-card">
        <h3>Features Demonstrated</h3>
        <ul>
          <li>✅ Automatic state persistence to localStorage</li>
          <li>✅ State restoration on page refresh</li>
          <li>✅ Namespaced storage keys to prevent conflicts</li>
          <li>✅ SSR-safe client-only execution</li>
          <li>✅ Seamless integration with Nuxt and Pinia</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
const counterStore = useCounterStore()

const reloadPage = () => {
  window.location.reload()
}
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
  font-family: Arial, sans-serif;
}

h1 {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 2rem;
  color: #333;
}

.demo-section {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.card {
  background: #f5f5f5;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.info-card {
  background: #e3f2fd;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #bbdefb;
}

.features-card {
  background: #fff3e0;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #ffcc02;
}

h2 {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #333;
}

h3 {
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #333;
}

.counter-controls {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 1rem 0;
}

.counter-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.button-group {
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn-red {
  background: #f44336;
  color: white;
}

.btn-red:hover {
  background: #d32f2f;
}

.btn-green {
  background: #4caf50;
  color: white;
}

.btn-green:hover {
  background: #388e3c;
}

.btn-gray {
  background: #757575;
  color: white;
}

.btn-gray:hover {
  background: #616161;
}

.btn-blue {
  background: #2196f3;
  color: white;
}

.btn-blue:hover {
  background: #1976d2;
}

code {
  background: #f0f0f0;
  padding: 0.2rem 0.4rem;
  border-radius: 3px;
  font-family: monospace;
}

ul {
  list-style: none;
  padding-left: 0;
}

li {
  margin: 0.5rem 0;
}

p {
  margin: 0.5rem 0;
  line-height: 1.5;
}
</style>