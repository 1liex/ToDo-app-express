import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
dotenv.config();

const db_url = process.env.DB_URL;
mongoose.connect(db_url).then(() => {
  app.listen(3000, () => console.log("run on http://localhost:3000"));
});

const ToDoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
  },
  { strict: "throw" }
);

const Task = mongoose.model("Task", ToDoSchema);

app.get("/", async (req, res) => {
  try {
    const getTask = await Task.find();
    console.log(getTask);
    res.send(getTask);
  } catch (err) {
    console.log(err.message);
    res.send({ msg: err.message });
  }
});

app.post("/add", async (req, res) => {
  try {
    const addTask = new Task({ title: req.body.title });
    await addTask.save();
    console.log("Task added successfully!");
    res.json({ msg: "Task added successfully!" });
  } catch (err) {
    console.log(err.errmsg);
    res.send({ msg: err.errmsg });
  }
});

app.put("/update", async (req, res) => {
  try {
    await Task.updateOne({ _id: req.body.id }, { title: req.body.title });
    res.send({ msg: "Task edit succussfully!" });
  } catch (err) {
    console.log(err.message);
    res.send({ msg: err.message });
  }
});

app.delete("/delete", async (req, res) => {
  try {
    await Task.deleteOne({ _id: req.body.id });
    res.send({ msg: "Task deleted successfully!" });
  } catch (err) {
    console.log(err.message);
    res.send({ msg: err.message });
  }
});
