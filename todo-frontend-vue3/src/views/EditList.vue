<script setup>
import TodoServices from "@/services/TodoServices.js";
import ListItemDisplay from "@/components/ListItemDisplay.vue";
import ListItemAdd from "@/components/ListItemAdd.vue";
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  id: { required: true },
});

const listName = ref("");
const items = ref([]);
const message = ref("");
const messageType = ref("");
const errors = ref({});
const showAddItem = ref(false);

onMounted(() => {
  loadList();
});

function loadList() {
  TodoServices.getList(props.id)
    .then((response) => {
      const list = response.data.list || {};
      listName.value = list.name || "";
    })
    .catch((error) => {
      message.value = "Error loading list.";
      messageType.value = "error";
      console.log(error);
    });

  TodoServices.getListItems(props.id)
    .then((response) => {
      items.value = response.data.items || [];
    })
    .catch((error) => {
      items.value = [];
      console.log(error);
    });
}

function updateList() {
  errors.value = {};
  message.value = "";

  if (!listName.value.trim()) {
    errors.value.name = "Name is required.";
    return;
  }

  TodoServices.updateList(props.id, { name: listName.value.trim() })
    .then(() => {
      message.value = "List updated.";
      messageType.value = "success";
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
        message.value = "Error updating list.";
        messageType.value = "error";
        console.log(error);
      }
    });
}

function cancel() {
  router.push({ name: "lists" });
}

function toggleAddItem() {
  showAddItem.value = !showAddItem.value;
}

function onItemAdded() {
  showAddItem.value = false;
  message.value = "Added Item";
  messageType.value = "success";
  loadList();
}

function onItemUpdated() {
  message.value = "Item updated.";
  messageType.value = "success";
  loadList();
}

function onItemDeleted() {
  message.value = "Item deleted.";
  messageType.value = "success";
  loadList();
}
</script>

<template>
  <div class="main-content">
    <div class="content-card">
      <h1 class="page-title">Edit List</h1>
      <p class="page-subtitle">{{ listName }}</p>
      <p v-if="message" class="page-subtitle" :style="{ color: messageType === 'error' ? '#c62828' : '#2e7d32' }">
        {{ message }}
      </p>

      <div class="form-inline">
        <div class="form-group">
          <label for="listName">Name</label>
          <input v-model="listName" type="text" id="listName" />
          <span v-if="errors.name" class="text-error">{{ errors.name }}</span>
        </div>

        <div class="btn-group">
          <button class="btn" @click="toggleAddItem">Add Item</button>
          <button class="btn btn-success" @click="updateList">Update List</button>
          <button class="btn btn-danger" @click="cancel">Cancel</button>
        </div>
      </div>

      <!-- Add Item Row -->
      <ListItemAdd
        v-if="showAddItem"
        :listId="props.id"
        @itemAdded="onItemAdded"
      />

      <!-- Items Table -->
      <table v-if="items.length > 0" class="items-table mt-20">
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>State</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <ListItemDisplay
            v-for="item in items"
            :key="item.id"
            :item="item"
            :listId="props.id"
            @itemUpdated="onItemUpdated"
            @itemDeleted="onItemDeleted"
          />
        </tbody>
      </table>

      <p v-if="items.length === 0" class="text-center mt-20" style="color: #999;">
        No items yet. Click "Add Item" to create one.
      </p>
    </div>
  </div>
</template>
