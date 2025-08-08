<script lang="ts">
  import { onMount } from 'svelte'
  let name = 'world'
  let greeting = ''
  onMount(async () => {
    try {
      const res = await fetch('/api/greeting?name=Svelte')
      const data = await res.json()
      greeting = data.message
    } catch (e) {
      console.error(e)
    }
  })
</script>

<main>
  <h1>Hello {name}!</h1>
  {#if greeting}
    <p>API says: {greeting}</p>
  {/if}
</main>

<style>
  main { font-family: system-ui, sans-serif; padding: 2rem; }
</style>
