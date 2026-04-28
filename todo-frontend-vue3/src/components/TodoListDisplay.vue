<script setup>
import TodoServices from "@/services/TodoServices.js";
import { ref } from "vue";

const props = defineProps(["list"]);
const emit = defineEmits(["deletedList"]);

const showDeleteModal = ref(false);
const deleteError = ref(false);

function deleteList() {
  TodoServices.deleteList(props.list.id)
    .then(() => {
      showDeleteModal.value = false;
      deleteError.value = false;
      emit("deletedList");
    })
    .catch((error) => {
      console.log(error);
      deleteError.value = true;
    });
}
</script>

<template>
  <div class="todo-row">
    <span class="todo-name">{{ props.list.name }}</span>
    <div class="todo-actions">
      <router-link :to="{ name: 'editList', params: { id: props.list.id } }" custom v-slot="{ navigate }">
        <button class="btn" @click="navigate">Edit</button>
      </router-link>
      <button class="btn" @click="showDeleteModal = true">Delete</button>
    </div>
  </div>

  <!-- Delete Confirmation Modal -->
  <div v-if="showDeleteModal" class="modal-overlay" @click.self="showDeleteModal = false">
    <div class="modal-box">
      <button class="close-btn" @click="showDeleteModal = false">&times;</button>

      <p v-if="!deleteError" class="modal-title">
        Are you sure you want to delete "{{ props.list.name }}"?
      </p>
      <p v-if="deleteError" class="modal-title" style="color: #c62828;">
        Error deleting "{{ props.list.name }}".
      </p>

      <div class="btn-group">
        <button v-if="!deleteError" class="btn" @click="showDeleteModal = false">No, Cancel</button>
        <button v-if="!deleteError" class="btn btn-danger" @click="deleteList">Yes, Delete</button>
        <button v-if="deleteError" class="btn" @click="deleteError = false; showDeleteModal = false">Close</button>
      </div>
    </div>
  </div>
</template>
