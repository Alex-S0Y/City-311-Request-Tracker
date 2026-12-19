<script setup>
import RequestCard from "./RequestCard.vue";

defineProps({
  requests: { type: Array, required: true },
});
</script>

<template>
  <section class="request-list">
    <p v-if="requests.length === 0">No requests yet.</p>
    <RequestCard
      v-else
      v-for="item in requests"
      :key="item.id"
      :request="item"
    />
  </section>
</template>