import axios from "axios";

const baseurl = "/todoapi/";

const apiClient = axios.create({
  baseURL: baseurl,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Requested-With": "XMLHttpRequest",
  },
});

apiClient.interceptors.request.use((config) => {
  let token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = "Bearer " + token;
  }
  return config;
});

export default {
  getLists() {
    return apiClient.get("lists");
  },
  getList(id) {
    return apiClient.get("lists/" + id);
  },
  addList(list) {
    return apiClient.post("lists", list);
  },
  updateList(listId, list) {
    return apiClient.put("lists/" + listId, list);
  },
  deleteList(listId) {
    return apiClient.delete("lists/" + listId);
  },
  getListItems(listId) {
    return apiClient.get("lists/" + listId + "/items");
  },
  addListItem(listId, item) {
    return apiClient.post("lists/" + listId + "/items", item);
  },
  updateListItem(listId, itemId, item) {
    return apiClient.put("lists/" + listId + "/items/" + itemId, item);
  },
  deleteListItem(listId, itemId) {
    return apiClient.delete("lists/" + listId + "/items/" + itemId);
  },
  getUser() {
    return apiClient.get("users");
  },
  addUser(user) {
    return axios.post(baseurl + "users", user, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
      },
    });
  },
  loginUser(user) {
    return axios.post(baseurl + "users/login", user, {
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "X-Requested-With": "XMLHttpRequest",
        Authorization: "Basic " + btoa(user.username + ":" + user.password),
      },
    });
  },
  logoutUser() {
    return apiClient.post("users/logout");
  },
};
