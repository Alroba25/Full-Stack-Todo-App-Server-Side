const Todo = require("../Models/Todo");
exports.addTodo = async (req, res) => {
  try {
    const { title, description, isCompleted } = req.body;
    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Please provide all the required fields" });
    }
    const newTodo = new Todo({
      title,
      description,
      isCompleted,
      user: req.user.id,
    });
    await newTodo.save();
    return res
      .status(201)
      .json({ message: "Todo added successfully", newTodo });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ masseage: "ID is required" });
    }
    const deleteTodo = await Todo.findByIdAndDelete(id);
    if (!deleteTodo) {
      return res.status(400).json({ masseage: "Todo not found" });
    }
    return res
      .status(200)
      .json({ message: "Todo deleted successfully", deleteTodo });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, isCompleted } = req.body;
    if (!id) {
      return res.status(400).json({ masseage: "ID is required" });
    }
    if (!title && !description && !isCompleted) {
      return res
        .status(400)
        .json({ masseage: "Please provide at least one field to update" });
    }
    const updateTodo = await Todo.findByIdAndUpdate(
      id,
      { title, description, isCompleted },
      { new: true },
    );
    if (!updateTodo) {
      return res.status(404).json({ masseage: "Todo not found" });
    }
    return res
      .status(200)
      .json({ message: "Todo updated successfully", updateTodo });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.getTodo = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ masseage: "ID is required" });
    }
    const todo = await Todo.findById(id).populate("user", "name email");
    if (!todo) {
      return res.status(400).json({ masseage: "Todo not found" });
    }
    return res.status(200).json({ message: "Todo fetched successfully", todo });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.deleteAllTodos = async (req, res) => {
  try {
    const deleteTodos = await Todo.deleteMany();
    if (!deleteTodos) {
      return res.status(400).json({ masseage: "Todos not found" });
    }
    return res
      .status(200)
      .json({ message: "All Todos deleted successfully", deleteTodos });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.getAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user.id }).populate(
      "user",
      "name email",
    );
    return res
      .status(200)
      .json({ message: "Todos fetched successfully", todos });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
exports.adminGetAllTodos = async (req, res) => {
  try {
    const todos = await Todo.find().populate("user", "name email");
    if (!todos) {
      return res.status(400).json({ masseage: "Todos not found" });
    }
    return res
      .status(200)
      .json({ message: "Todos fetched successfully", todos });
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
