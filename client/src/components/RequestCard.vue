<script setup>
defineProps({
  request: { type: Object, required: true },
});
</script>

<template>
  <article class="card">
    <h3>{{ request.title }}</h3>
    <p>{{ request.status }}</p>
  </article>
</template>