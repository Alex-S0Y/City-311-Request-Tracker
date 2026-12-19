<script setup>
import { reactive, ref } from "vue";
import { createRequest } from "../api.js";

const CATEGORIES = ["Pothole", "Streetlight", "Graffiti", "Missed Trash Pickup", "Other"];

const form = reactive({
  title: "",
  category: "",
  address: "",
  description: "",
});

const formError = ref("");
const submitting = ref(false);

const emit = defineEmits(["created"]);

async function handleSubmit() {
  formError.value = "";

  if (!form.title || !form.category || !form.address || !form.description) {
    formError.value = "Please fill out every field.";
    return;
  }

  submitting.value = true;
  try {
    const newRequest = await createRequest({ ...form });
    emit("created", newRequest);
    Object.assign(form, { title: "", category: "", address: "", description: "" });
  } catch (err) {
    formError.value = err.message;
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <form class="request-form" @submit.prevent="handleSubmit">
    <h2>Report an issue</h2>

    <label for="title">Title</label>
    <input id="title" v-model="form.title" />

    <label for="category">Category</label>
    <select id="category" v-model="form.category">
      <option value="" disabled>Select a category</option>
      <option v-for="c in CATEGORIES" :key="c" :value="c">{{ c }}</option>
    </select>

    <label for="address">Address</label>
    <input id="address" v-model="form.address" />

    <label for="description">Description</label>
    <textarea id="description" v-model="form.description"></textarea>

    <p v-if="formError" class="form-error">{{ formError }}</p>

    <button type="submit" :disabled="submitting">
      {{ submitting ? "Submitting..." : "Submit request" }}
    </button>
  </form>
</template>