<script setup>
import TodoServices from "@/services/TodoServices.js";
import { ref } from "vue";

const props = defineProps(["item", "listId"]);
const emit = defineEmits(["itemUpdated", "itemDeleted"]);

const editing = ref(false);
const editName = ref(props.item.name);
const editDescription = ref(props.item.description || "");
const editState = ref(props.item.state || "in-progress");

function startEdit() {
  editName.value = props.item.name;
  editDescription.value = props.item.description || "";
  editState.value = props.item.state || "in-progress";
  editing.value = true;
}

function saveItem() {
  TodoServices.updateListItem(props.listId, props.item.id, {
    name: editName.value,
    description: editDescription.value,
    state: editState.value,
  })
    .then(() => {
      editing.value = false;
      emit("itemUpdated");
    })
    .catch((error) => {
      console.log(error);
    });
}

function deleteItem() {
  TodoServices.deleteListItem(props.listId, props.item.id)
    .then(() => {
      emit("itemDeleted");
    })
    .catch((error) => {
      console.log(error);
    });
}
</script>

<template>
  <!-- Display mode -->
  <tr v-if="!editing">
    <td>{{ props.item.name }}</td>
    <td>{{ props.item.description }}</td>
    <td>{{ props.item.state }}</td>
    <td>
      <div class="actions-cell">
        <button class="btn" @click="startEdit">Edit</button>
        <button class="btn btn-danger" @click="deleteItem">Delete</button>
      </div>
    </td>
  </tr>

  <!-- Edit mode -->
  <tr v-if="editing">
    <td><input v-model="editName" type="text" /></td>
    <td><input v-model="editDescription" type="text" /></td>
    <td>
      <select v-model="editState">
        <option value="in-progress">in-progress</option>
        <option value="complete">complete</option>
        <option value="cancelled">cancelled</option>
      </select>
    </td>
    <td>
      <div class="actions-cell">
        <button class="btn btn-success" @click="saveItem">Save</button>
        <button class="btn" @click="editing = false">Cancel</button>
      </div>
    </td>
  </tr>
</template>
