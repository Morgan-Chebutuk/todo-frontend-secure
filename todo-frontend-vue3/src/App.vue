<template>
  <div>
    <h1>To-Do App</h1>

    <nav>
      <router-link to="/">Login</router-link> |
      <router-link to="/lists">Lists</router-link> |
      <router-link to="/add">Add List</router-link>
    </nav>

    <router-view />
  </div>
</template>

<script>
export default {
  name: "App",
};
import TodoServices from '@/services/TodoServices.js';
</script>