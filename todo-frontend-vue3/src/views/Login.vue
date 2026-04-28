<script setup>
import TodoServices from "@/services/TodoServices.js";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const message = ref("");
const messageType = ref("");

const username = ref("");
const password = ref("");

const showCreateModal = ref(false);
const newUser = ref({ firstName: "", lastName: "", username: "", password: "" });
const createErrors = ref({});
const createMessage = ref("");

function login() {
  if (!username.value.trim() || !password.value) {
    message.value = "Please enter both username and password.";
    messageType.value = "error";
    return;
  }

  const user = {
    username: username.value.trim(),
    password: password.value,
  };

  TodoServices.loginUser(user)
    .then((response) => {
      const token = response.data.token;
      localStorage.setItem("token", token);
      localStorage.setItem("username", user.username);

      TodoServices.getUser()
        .then((resp) => {
          const userData = resp.data.user || resp.data;
          const fullName =
            ((userData.firstName || "") + " " + (userData.lastName || "")).trim() ||
            user.username;
          localStorage.setItem("displayName", fullName);
          router.push({ name: "lists" });
        })
        .catch(() => {
          localStorage.setItem("displayName", user.username);
          router.push({ name: "lists" });
        });
    })
    .catch(() => {
      message.value = "Login Failed. Please check your username and password.";
      messageType.value = "error";
    });
}

function openCreateModal() {
  showCreateModal.value = true;
  createMessage.value = "";
  createErrors.value = {};
  newUser.value = { firstName: "", lastName: "", username: "", password: "" };
}

function closeCreateModal() {
  showCreateModal.value = false;
}

function createAccount() {
  createErrors.value = {};
  createMessage.value = "";

  TodoServices.addUser(newUser.value)
    .then((response) => {
      showCreateModal.value = false;
      if (response.data && response.data.token) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("username", newUser.value.username);
        const fullName =
          ((newUser.value.firstName || "") + " " + (newUser.value.lastName || "")).trim() ||
          newUser.value.username;
        localStorage.setItem("displayName", fullName);
      }
      message.value = "User successfully created. Please log in.";
      messageType.value = "success";
      username.value = newUser.value.username;
      password.value = "";
    })
    .catch((error) => {
      if (error.response && error.response.status === 406) {
        const data = error.response.data;
        if (Array.isArray(data)) {
          for (const obj of data) {
            createErrors.value[obj.attributeName || "general"] = obj.message;
          }
        } else {
          createMessage.value = "Validation error.";
        }
      } else {
        createMessage.value =
          "Error creating account: " +
          (error.response ? error.response.status + " " + error.response.statusText : error.message);
        console.log("Create account error:", error);
      }
    });
}
</script>

<template>
  <div class="main-content">
    <div class="content-card">
      <h1 class="page-title">Login</h1>

      <p v-if="message" :class="['message', messageType]">{{ message }}</p>

      <div class="form-inline">
        <div class="form-group">
          <label for="username">Username</label>
          <input v-model="username" type="text" id="username" placeholder="user" />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            v-model="password"
            type="password"
            id="password"
            placeholder="pass"
            @keyup.enter="login"
          />
        </div>

        <div class="btn-group">
          <button class="btn btn-success" @click="login">Login</button>
          <button class="btn" @click="openCreateModal">Create Account</button>
        </div>
      </div>
    </div>

    <!-- Create Account Modal -->
    <div v-if="showCreateModal" class="modal-overlay" @click.self="closeCreateModal">
      <div class="modal-box">
        <button class="close-btn" @click="closeCreateModal">&times;</button>
        <p class="modal-title">Create a To-Do List Account</p>

        <p v-if="createMessage" class="message error">{{ createMessage }}</p>

        <div class="form-group">
          <label for="firstName">First Name</label>
          <input v-model="newUser.firstName" type="text" id="firstName" placeholder="First" />
          <span v-if="createErrors.firstName" class="text-error">{{ createErrors.firstName }}</span>
        </div>

        <div class="form-group">
          <label for="lastName">Last Name</label>
          <input v-model="newUser.lastName" type="text" id="lastName" placeholder="Last" />
          <span v-if="createErrors.lastName" class="text-error">{{ createErrors.lastName }}</span>
        </div>

        <div class="form-group">
          <label for="newUsername">Username</label>
          <input v-model="newUser.username" type="text" id="newUsername" placeholder="user" />
          <span v-if="createErrors.username" class="text-error">{{ createErrors.username }}</span>
        </div>

        <div class="form-group">
          <label for="newPassword">Password</label>
          <input v-model="newUser.password" type="password" id="newPassword" placeholder="pass" />
          <span v-if="createErrors.password" class="text-error">{{ createErrors.password }}</span>
        </div>

        <div class="btn-group">
          <button class="btn btn-success" @click="createAccount">Create</button>
          <button class="btn" @click="closeCreateModal">Cancel</button>
        </div>
      </div>
    </div>
  </div>
</template>
