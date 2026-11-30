<script lang="ts">
  import { onMount } from 'svelte';
  import Bagel from '../../lib/components/Bagel.svelte';

  let online = $state(true);
  let loading = $state(true);

  onMount(() => {
    online = navigator.onLine;

    const Online = () => (online = true);
    const Offline = () => (online = false);
    const done = () => (loading = false);

    window.addEventListener('online', Online);
    window.addEventListener('offline', Offline);

    if (document.readyState === 'complete') done();
    else window.addEventListener('load', done);

    return () => {
      window.removeEventListener('online', Online);
      window.removeEventListener('offline', Offline);
      window.removeEventListener('load', done);
    };
  });
</script>

<svelte:head>
  <title>Order | Bagl</title>
</svelte:head>

<div class="page-header">

  {#if !online}
    <div class="banner">You are offline. Showing saved data.</div>
  {:else if loading}
    <div class="banner">Loading...</div>
  {/if}

  <h1>Buy a Bagel</h1>
  <p>Click on any bagel to add it to your cart!</p>
</div>

<div class="bagel-bin">
  <Bagel
    priority
    id={1}
    img="Ancient-Grain-Bagel.webp"
    name="Ancient Grain"
    price={9.5}
    cal={290}
  />
  <Bagel
    id={2}
    img="Cinnamon-Raisin-Bagel.webp"
    name="Cinnamon Raisin"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={3}
    img="Cranberry-Bagel.webp"
    name="Cranberry"
    price={9.5}
    cal={310}
  />
  <Bagel
    id={4}
    img="Everything-Bagel.webp"
    name="Everything"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={5}
    img="Garlic-Bagel.webp"
    name="Garlic"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={6}
    img="Honey-Wholewheat-Bagel.webp"
    name="Honey Wholewheat"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={7}
    img="Onion-Bagel.webp"
    name="Onion"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={8}
    img="Plain-Bagel.webp"
    name="Plain"
    price={9.5}
    cal={270}
  />
  <Bagel
    id={9}
    img="Poppyseed-Bagel.webp"
    name="Poppyseed"
    price={9.5}
    cal={280}
  />
  <Bagel
    id={10}
    img="Pumpernickel-Bagel.webp"
    name="Pumpernickel"
    price={9.5}
    cal={270}
  />
  <Bagel
    id={11}
    img="Sesame-Seed-Bagel.webp"
    name="Sesame Seed"
    price={9.5}
    cal={290}
  />
</div>

<style>
  .bagel-bin {
    list-style: none;
    margin: 0;
    padding: 1em;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 40px;
  }

  .banner {
    font-size: 1.4rem;
    border-radius: 0.25em;
    padding: 8px;
    margin-bottom: 4px;
    min-width: 200px;
    width: fit-content;
    background: var(--bg-deep);
    color: var(--text-muted);
    border: 1px solid var(--accent);
  }

  .page-header {
    text-align: left;
    padding-left: 0.75em;
    color: var(--text);
  }

  h1 {
    color: var(--text);
  }
  p {
    font-size: 1.2rem;
    margin: 0;
  }
</style>
