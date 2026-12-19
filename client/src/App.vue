<script setup>
import { ref, onMounted } from "vue";
import { getRequests } from "./api.js";
import RequestForm from "./components/RequestForm.vue";
import RequestList from "./components/RequestList.vue";

const requests = ref([]);
const loading = ref(false);
const error = ref("");

onMounted(async () => {
  loading.value = true;
  try {
    requests.value = await getRequests();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
});

function handleCreated(newRequest) {
  requests.value.unshift(newRequest);
}
</script>

<template>
  <main class="app">
    <header>
      <h1>City 311 Request Tracker</h1>
    </header>

    <RequestForm @created="handleCreated" />

    <section>
      <h2>Service requests</h2>
      <p v-if="loading">Loading...</p>
      <p v-else-if="error" class="error">Could not load requests: {{ error }}</p>
      <RequestList v-else :requests="requests" />
    </section>
  </main>
</template>

<style scoped></style>