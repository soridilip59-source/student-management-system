const express = require("express");
const cors = require("cors");

const Student = require("./models/Student");

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(express.json());

app.use(cors());


// =====================================================
// TEST ROUTE
// =====================================================

app.get("/", (req, res) => {

    res.send("Student Management API is running");

});


// =====================================================
// CREATE STUDENT
// POST /students
// =====================================================

app.post("/students", async (req, res) => {

    try {

        const student = new Student({

            name: req.body.name,

            email: req.body.email,

            age: req.body.age,

            course: req.body.course

        });


        await student.save();


        res.status(201).json({

            message: "Student added successfully",

            student: student

        });


    } catch (error) {

        res.status(500).json({

            message: "Failed to add student",

            error: error.message

        });

    }

});


// =====================================================
// READ ALL STUDENTS
// GET /students
// =====================================================

app.get("/students", async (req, res) => {

    try {

        const students =
            await Student.find();


        res.status(200).json(students);


    } catch (error) {

        res.status(500).json({

            message: "Failed to fetch students",

            error: error.message

        });

    }

});


// =====================================================
// UPDATE STUDENT
// PUT /students/:id
// =====================================================

app.put("/students/:id", async (req, res) => {

    try {

        const updatedStudent =
            await Student.findByIdAndUpdate(

                req.params.id,

                {

                    name: req.body.name,

                    email: req.body.email,

                    age: req.body.age,

                    course: req.body.course

                },

                {
                    new: true
                }

            );


        if (!updatedStudent) {

            return res.status(404).json({

                message: "Student not found"

            });

        }


        res.status(200).json({

            message: "Student updated successfully",

            student: updatedStudent

        });


    } catch (error) {

        res.status(500).json({

            message: "Failed to update student",

            error: error.message

        });

    }

});


// =====================================================
// DELETE STUDENT
// DELETE /students/:id
// =====================================================

app.delete("/students/:id", async (req, res) => {

    try {

        const deletedStudent =
            await Student.findByIdAndDelete(
                req.params.id
            );


        if (!deletedStudent) {

            return res.status(404).json({

                message: "Student not found"

            });

        }


        res.status(200).json({

            message: "Student deleted successfully",

            student: deletedStudent

        });


    } catch (error) {

        res.status(500).json({

            message: "Failed to delete student",

            error: error.message

        });

    }

});


module.exports = app;