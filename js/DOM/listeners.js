import { app } from "./elements.js";
import { renderSignUp, renderAdminPage} from "./render.js";
import { User} from "../models/user.js";
import { Task } from "../models/task.js";
import { validateTask } from "../storage/validateTask.js";
import { state } from "../data/state.js";
import { validateLogin, validateSignup } from "../storage/validateUser.js";
import { updateTask, deleteTask } from "../services/servicesTask.js";


export function setUpListeners() {

    //Button general Login.
    app.addEventListener("click", (event) => {
            if (event.target.tagName === "A") {
                renderSignUp()
            }
        })
    

    //Button Login- Sign in.    
    app.addEventListener("submit", event => {
            event.preventDefault();
            if (event.target.id === "loginForm") {
                const emailLogin = event.target.querySelector("#emailLogin").value;
                const passwordLogin = event.target.querySelector("#passwordLogin").value;
                validateLogin(emailLogin, passwordLogin)

            }
    })

    //Button register- Sign Up.
    app.addEventListener("submit", event => {
        event.preventDefault();
            if (event.target.id === "signUpForm") {
                const nameSignUp = event.target.querySelector("#nameSignUp").value.trim();
                const emailSignUp = event.target.querySelector("#emailSignUp").value.trim();
                const passwordSignUp = event.target.querySelector("#passwordSignUp").value.trim();

                const user = new User(nameSignUp, emailSignUp, passwordSignUp) //Constructor.

                validateSignup(user.name, user.email, user.password, user.rol)

            }

    })
    //Button Admin view - Form register.
    app.addEventListener("click", event => {
        if (event.target.id === "togleRegisterTask") { //Button new event.
            const formTasksRegister = document.getElementById("formTasksRegister");
            formTasksRegister.style.display = formTasksRegister.style.display === "block" ? "none" : "block";
        }
    });
    
    app.addEventListener("submit", event => {
        event.preventDefault();
        if (event.target.id === "formTasksRegister") {
            const taskTitle = event.target.querySelector("#taskName").value.trim();
            const taskDescription = event.target.querySelector("#taskDesc").value.trim(); 
            const taskState = event.target.querySelector("#taskState").value.trim();      

            const task = new Task(taskTitle, taskDescription, taskState);

            validateTask(task)

        }

    });

    let taskIdEditing = null;


// Open modal.

app.addEventListener("click", (e) => {
    if (e.target.classList.contains("editTask")) {

        const id = e.target.dataset.id;
        taskIdEditing = id;

        const task = state.tasks.find(t => t.id == id);

        document.getElementById("editTitle").value = task.tasktitle;
        document.getElementById("editDescription").value = task.taskDescription;
        document.getElementById("taskState").value = task.taskState;

        document.getElementById("editModal").classList.remove("hidden");
    }
});



   //Close modal.

app.addEventListener("click", (e) => {
    if (e.target.id === "closeModal") {
        document.getElementById("editModal").classList.add("hidden");
        taskIdEditing = null;
    }
});

 //Button register Task.
    app.addEventListener("submit", async (e) => {

        if (e.target.id === "editTaskForm") {

            e.preventDefault(); // Prevents the page from refreshing

            const title = document.getElementById("editTitle").value.trim();
            const desc = document.getElementById("editDescription").value.trim();           

            if (!title|| !desc) {
                alert("Todos los campos son obligatorios");
                return;
            }

            const updatedData = {
                taskTitle: title,
                taskDescription: desc                
            };

            try {
                await updateTask(taskIdEditing, updatedData);

                document.getElementById("editModal").classList.add("hidden");
                taskIdEditing = null;

                // See changes
                renderAdminPage("algo");

            } catch (error) {
                console.error("Error actualizando tarea:", error);
                alert("No se pudo actualizar la tarea");
            }
        }
    }); 

        document.addEventListener("click", async (e) => {

        if (e.target.classList.contains("deleteTask")) {
            const id = e.target.dataset.id;

            const confirmDelete = confirm("¿Seguro que quieres eliminar la tarea?");
            if (!confirmDelete) return;

            await deleteTask(id);

            renderAdminPage(state.currentUser.name);
        }

    }); 
 
}


    