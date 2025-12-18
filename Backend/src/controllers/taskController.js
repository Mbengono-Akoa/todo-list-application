import taskModel from "../models/taskModel.js";

export const createTask = async (req, res) => {
    try{
        const { title, description, priority } = req.body;

        if (!title) {
            return res.status(400).json({ message: "Title is required" });
        }

        const task = new taskModel({
            title,
            description,
            priority,
            user: req.userid
        });

        await task.save();

        res.status(201).json({
            status: "success",
            message: "Task created successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTasks = async (req, res) => {
    try{
        const { status } = req.query;
        const query = { user: req.userid };

        if (status) {
            query.status = status;
        }

        const tasks = await taskModel
        .find(query)
        .sort({ createdAt: -1 });

        res.status(200).json({
            status: "success",
            count: tasks.length,
            data: tasks,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getTaskById = async (req, res) => {
    try{
        const task = await taskModel.findOne({
            _id: req.params.id,
            user: req.userid,
        });

        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ data: task });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateTask = async (req, res) => {
    try{
        const updatedTask = await taskModel.findOneAndUpdate(
            { _id: req.params.id, user: req.userid },
            req.body,
            { new: true }
        );

        if (!updatedTask) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({
            message: "Task updated successfully",
            data: updatedTask,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteTask = async (req, res) => {
    try{
        const deleted = await taskModel.findOneAndDelete({
            _id: req.params.id,
            user: req.userid,
        });

        if (!deleted) {
            return res.status(404).json({ message: "Task not found" });
        }

        res.status(200).json({ message: "Task deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};