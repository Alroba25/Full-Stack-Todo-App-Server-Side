const express = require("express");
const router = express.Router();
const {
  addTodo,
  getAllTodos,
  deleteTodo,
  updateTodo,
  getTodo,
  adminGetAllTodos,
  deleteAllTodos,
} = require("../Controllers/todo.controllers");
const {
  registerUser,
  loginUser,
  userProfile,
  allUsers,
  deleteUser,
  makeUserAdmin,
} = require("../Controllers/user.controllers");
const { authCheck, adminAuth } = require("../Auth");
// ** login and register routes
router.post("/register", registerUser);
router.post("/login", loginUser);
// ** user routes
router.post("/todo", authCheck, addTodo);
router.get("/todo", authCheck, getAllTodos);
router.delete("/todo/:id", authCheck, deleteTodo);
router.put("/todo/:id", authCheck, updateTodo);
router.get("/todo/:id", authCheck, getTodo);
router.get("/userProfile", authCheck, userProfile);
// ** admin routes
router.get("/admin/allUsers", authCheck, adminAuth, allUsers);
router.get("/admin/allTodos", authCheck, adminAuth, adminGetAllTodos);
router.get("/admin/todo/:id", authCheck, adminAuth, getTodo);
router.delete("/admin/todo/:id", authCheck, adminAuth, deleteTodo);
router.delete("/admin/todos", authCheck, adminAuth, deleteAllTodos);
router.put("/admin/todo/:id", authCheck, adminAuth, updateTodo);
router.delete("/admin/user/:id", authCheck, adminAuth, deleteUser);
router.put("/admin/user/:id", authCheck, adminAuth, makeUserAdmin);
module.exports = router;
