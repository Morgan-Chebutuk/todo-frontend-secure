<script setup>
import TodoServices from "@/services/TodoServices.js";
import { ref } from "vue";

const props = defineProps(["listId"]);
const emit = defineEmits(["itemAdded"]);

const name = ref("");
const description = ref("");
const state = ref("in-progress");

function addItem() {
  if (!name.value.trim()) return;

  TodoServices.addListItem(props.listId, {
    name: name.value.trim(),
    description: description.value,
    state: state.value,
  })
    .then(() => {
      name.value = "";
      description.value = "";
      state.value = "in-progress";
      emit("itemAdded");
    })
    .catch((error) => {
      console.log(error);
    });
}
</script>

<template>
  <div class="mt-20" style="border: 1px solid #eee; border-radius: 4px; padding: 15px;">
    <p style="font-weight: 600; margin-bottom: 10px; text-align: center;">Add New Item</p>
    <div style="display: flex; gap: 10px; align-items: flex-end; flex-wrap: wrap;">
      <div class="form-group" style="flex: 1; min-width: 120px; margin-bottom: 0;">
        <label>Name</label>
        <input v-model="name" type="text" placeholder="Item name" />
      </div>
      <div class="form-group" style="flex: 2; min-width: 150px; margin-bottom: 0;">
        <label>Description</label>
        <input v-model="description" type="text" placeholder="Description" />
      </div>
      <div class="form-group" style="flex: 1; min-width: 120px; margin-bottom: 0;">
        <label>State</label>
        <select v-model="state">
          <option value="in-progress">in-progress</option>
          <option value="complete">complete</option>
          <option value="cancelled">cancelled</option>
        </select>
      </div>
      <button class="btn btn-success" @click="addItem" style="height: 34px;">Add</button>
    </div>
  </div>
</template>
