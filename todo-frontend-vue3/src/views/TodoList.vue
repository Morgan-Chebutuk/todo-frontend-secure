<script setup>
import TodoServices from "@/services/TodoServices.js";
import TodoListDisplay from "@/components/TodoListDisplay.vue";
import { ref, onMounted } from "vue";

const lists = ref([]);
const message = ref("");

onMounted(() => {
  getLists();
});

function getLists() {
  TodoServices.getLists()
    .then((response) => {
      lists.value = response.data.lists || [];
      message.value = "";
    })
    .catch((error) => {
      message.value = "Error loading lists.";
      console.log(error);
    });
}

function onDeleted() {
  getLists();
}
</script>

<template>
  <div class="main-content">
    <div class="content-card">
      <h1 class="page-title">To-Do Lists</h1>

      <p v-if="message" class="message error">{{ message }}</p>

      <div class="todo-table">
        <TodoListDisplay
          v-for="list in lists"
          :key="list.id"
          :list="list"
          @deletedList="onDeleted"
        />

        <p v-if="lists.length === 0 && !message" class="text-center mt-20" style="color: #999;">
          No lists yet. Click "Add List" to create one.
        </p>
      </div>
    </div>
  </div>
</template>
