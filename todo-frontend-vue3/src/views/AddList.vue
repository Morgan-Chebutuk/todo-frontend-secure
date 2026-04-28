<script setup>
import TodoServices from "@/services/TodoServices.js";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const message = ref("");
const listName = ref("");
const errors = ref({});

function addList() {
  errors.value = {};
  message.value = "";

  if (!listName.value.trim()) {
    errors.value.name = "Name is required.";
    return;
  }

  TodoServices.addList({ name: listName.value.trim() })
    .then(() => {
      router.push({ name: "lists" });
    })
    .catch((error) => {
      if (error.response && error.response.status === 406) {
        const data = error.response.data;
        if (Array.isArray(data)) {
          for (const obj of data) {
            errors.value[obj.attributeName || "name"] = obj.message;
          }
        }
      } else {
        message.value = "Error adding list.";
        console.log(error);
      }
    });
}

function cancel() {
  router.push({ name: "lists" });
}
</script>

<template>
  <div class="main-content">
    <div class="content-card">
      <h1 class="page-title">Add A List</h1>
      <p class="page-subtitle">{{ listName || "" }}</p>

      <p v-if="message" class="message error">{{ message }}</p>

      <div class="form-inline">
        <div class="form-group">
          <label for="listName">Name</label>
          <input
            v-model="listName"
            type="text"
            id="listName"
            @keyup.enter="addList"
          />
          <span v-if="errors.name" class="text-error">{{ errors.name }}</span>
        </div>

        <div class="btn-group">
          <button class="btn btn-success" @click="addList">Add</button>
          <button class="btn" @click="cancel">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>
