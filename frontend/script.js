const studentForm =
    document.getElementById("studentForm");

const message =
    document.getElementById("message");


// =====================================================
// EDITING ID
// =====================================================

let editingId = null;


// =====================================================
// CREATE / UPDATE STUDENT
// =====================================================

studentForm.addEventListener(
    "submit",
    async (e) => {

        e.preventDefault();


        // =============================================
        // GET FORM VALUES
        // =============================================

        const name =
            document.getElementById("name").value;

        const email =
            document.getElementById("email").value;

        const age =
            document.getElementById("age").value;

        const course =
            document.getElementById("course").value;


        // =============================================
        // CREATE OBJECT
        // =============================================

        const studentData = {

            name: name,

            email: email,

            age: Number(age),

            course: course

        };


        try {

            let response;


            // =========================================
            // UPDATE
            // =========================================

            if (editingId) {

                response = await fetch(

                    `http://localhost:3000/students/${editingId}`,

                    {

                        method: "PUT",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify(
                                studentData
                            )

                    }

                );

            }


            // =========================================
            // CREATE
            // =========================================

            else {

                response = await fetch(

                    "http://localhost:3000/students",

                    {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body:
                            JSON.stringify(
                                studentData
                            )

                    }

                );

            }


            // =========================================
            // RESPONSE
            // =========================================

            const result =
                await response.json();


            message.textContent =
                result.message;


            // Clear form

            studentForm.reset();


            // Reset edit mode

            editingId = null;


            // Reload students

            loadStudents();

        }


        catch (error) {

            console.log(error);

            message.textContent =
                "Something went wrong";

        }

    }

);


// =====================================================
// READ STUDENTS
// =====================================================

async function loadStudents() {

    try {

        const response =
            await fetch(
                "http://localhost:3000/students"
            );


        const students =
            await response.json();


        const studentList =
            document.getElementById(
                "studentList"
            );


        // Clear old cards

        studentList.innerHTML = "";


        // =============================================
        // CREATE CARD FOR EACH STUDENT
        // =============================================

        students.forEach((student) => {


            const card =
                document.createElement("div");


            card.classList.add(
                "student-card"
            );


            // =========================================
            // CARD CONTENT
            // =========================================

            card.innerHTML = `

                <h2>
                    ${student.name}
                </h2>

                <p>
                    <strong>Email:</strong>
                    ${student.email}
                </p>

                <p>
                    <strong>Age:</strong>
                    ${student.age}
                </p>

                <p>
                    <strong>Course:</strong>
                    ${student.course}
                </p>


                <div class="buttons">

                    <button
                        class="edit-btn"
                    >
                        Edit
                    </button>


                    <button
                        class="delete-btn"
                    >
                        Delete
                    </button>

                </div>

            `;


            // Add card

            studentList.appendChild(card);


            // =========================================
            // EDIT BUTTON
            // =========================================

            const editButton =
                card.querySelector(
                    ".edit-btn"
                );


            editButton.addEventListener(
                "click",
                () => {


                    // Save ID

                    editingId =
                        student._id;


                    // Fill form

                    document.getElementById(
                        "name"
                    ).value =
                        student.name;


                    document.getElementById(
                        "email"
                    ).value =
                        student.email;


                    document.getElementById(
                        "age"
                    ).value =
                        student.age;


                    document.getElementById(
                        "course"
                    ).value =
                        student.course;


                    // Change button text

                    const submitButton =
                        studentForm.querySelector(
                            "button[type='submit']"
                        );


                    submitButton.textContent =
                        "Update Student";

                }

            );


            // =========================================
            // DELETE BUTTON
            // =========================================

            const deleteButton =
                card.querySelector(
                    ".delete-btn"
                );


            deleteButton.addEventListener(
                "click",
                async () => {


                    const confirmDelete =
                        confirm(
                            "Are you sure you want to delete this student?"
                        );


                    if (!confirmDelete) {

                        return;

                    }


                    try {

                        const response =
                            await fetch(

                                `http://localhost:3000/students/${student._id}`,

                                {

                                    method: "DELETE"

                                }

                            );


                        const result =
                            await response.json();


                        message.textContent =
                            result.message;


                        // Reload students

                        loadStudents();

                    }


                    catch (error) {

                        console.log(error);

                        message.textContent =
                            "Failed to delete student";

                    }

                }

            );

        });

    }


    catch (error) {

        console.log(error);

        message.textContent =
            "Failed to load students";

    }

}


// =====================================================
// LOAD STUDENTS WHEN PAGE OPENS
// =====================================================

loadStudents();