const express = require('express');
const router = express.Router();

const Task = require('../models/Task');
const auth = require('../middleware/authMiddleware');


// router.get('/', auth, async(req, res) => {
//     const tasks = await Task.find();
//     res.json(tasks);
// });

router.get('/', auth, async(req, res) => {
 try {
    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    // const totalTasks = await Task.countDocuments();
    const totalTasks = await Task.countDocuments({
            user: req.user.id
        });

    const tasks = await Task.find({user: req.user.id })
        .skip(skip)
        .limit(limit)
        .sort({ createdDate: -1 });

    res.json({
        tasks,
        currentPage: page,
        totalPages: Math.ceil(totalTasks / limit),
        totalTasks
    });
     } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// router.post('/', auth, async(req, res) => {
//     const task = new Task(req.body);
//     await task.save();
//     res.json(task);
// });

router.post('/', auth, async(req, res) => {
    try {
        const task = new Task({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            user: req.user.id
        });

        await task.save();
        res.status(201).json(task);
    } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
});


// router.put('/:id', auth, async(req, res) => {
//     const updatedTask = await Task.findByIdAndUpdate(
//         req.params.id,
//         req.body,
//         { new: true }
//     );

//     res.json(updatedTask);
// });

router.put('/:id', auth, async(req, res) => {

    try {

        const task = await Task.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if(!task) {

            return res.status(404).json({
                message: 'Task not found'
            });
        }

        task.title = req.body.title;
        task.description = req.body.description;
        task.status = req.body.status;

        await task.save();

        res.json(task);

    } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
});

// router.delete('/:id', auth, async(req, res) => {
//     await Task.findByIdAndDelete(req.params.id);
//     res.json({
//         message: 'Task Deleted'
//     });
// });

router.delete('/:id', auth, async(req, res) => {

    try {

        const task = await Task.findOneAndDelete({

            _id: req.params.id,

            user: req.user.id
        });

        if(!task) {

            return res.status(404).json({
                message: 'Task not found'
            });
        }

        res.json({
            message: 'Task Deleted'
        });

    } catch(error) {

        res.status(500).json({
            message: error.message
        });
    }
});

module.exports = router;