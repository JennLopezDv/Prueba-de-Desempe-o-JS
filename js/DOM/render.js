import { app } from "./elements.js";
import { state } from "../data/state.js";

let taskIdEditing = null;


//Visual login.
export function renderLogin() {
    app.innerHTML = 
    `
        <div class="mainForms">
        <section id="formsection" class="formvisible">
            
            <h1>Gestión de Tareas</h1>
            
            <form id="loginForm">
                <label for="emailLogin">Email: </label>
                <input id="emailLogin" type="email" placeholder="prueba@ejemplo.com" required><br>

                <label for="passwordLogin">Contraseña: </label>
                <input id="passwordLogin" type="password" placeholder="Tu contraseña" required><br>

                <button id="submitLogin" type="submit">Ingresar</button><br>  
            </form>

            <div id="sign up">
                ¿No tienes una cuenta? <a href="#">Regístrate aquí</a>
            </div>

        </section>
    </div>

    `
}

//Visual register.
export function renderSignUp() {
    app.innerHTML = ""
    const signUpSection = document.createElement("section");
    signUpSection.classList.add("signUpSection");
    signUpSection.innerHTML = `
        <p id="goBack">Atrás</p>

        <h1>Gestión de Eventos</h1>
        
        <form id="signUpForm">
            <label for="nameSignUp">Nombre completo: </label><br>
            <input id="nameSignUp" type="text" placeholder="Juan Diaz" required><br><br>

            <label for="emailSignUp">Email: </label><br>
            <input id="emailSignUp" type="email" placeholder="prueba@ejemplo.com" required><br><br>

            <label for="passwordSignUp">Contraseña: </label><br>
            <input id="passwordSignUp" type="password" placeholder="Tu contraseña" required><br><br>

            <button id="submitSignUp" type="submit">Registrarse</button><br>
        </form>
    `
    
    app.appendChild(signUpSection)

    //Button back.
    const goBack = document.getElementById("goBack").addEventListener(
        "click", (event) => {
            renderLogin();
        }
    )
}

//Sign out
function logout() {
    localStorage.removeItem("currentUser");
    state.currentUser = null;
    renderLogin();
}

//User view
export function renderUserPage(name) {
    app.innerHTML = ""
    const dashboardUser = document.createElement("section");
    dashboardUser.classList.add("dashboardUser");
    dashboardUser.innerHTML = `
        <button id="logoutBtn" type="button">Cerrar sesión</button>
        <p>Bienvenido ${name} eres user</p>

        <div id="requestsTasks"> 
            <section id="requests" class="sectionsTask">
                <p>Registrar tarea</p>
            </section>

            <section id="tasksRegister" class="sectionsTask">

                <button id="togleRegisterTask" type="button">Nueva tarea</button>

                <form id="formTasksRegister" style="display: none;">

                    <label for="taskName"> Título: </label>
                    <input id="taskName" type="text"><br><br>

                    <label for="taskDesc">Descripción: </label>
                    <input id="taskDesc" type="text"><br><br>

                    <label for="taskState">Seleccione Estado:</label> 
                        <select type="taskState" id="taskState">                            
                            <option value="progreso">En progreso</option>
                            <option value="terminada">Terminada</option>                
                        </select> 

                    <button id="submitTask" type="submit">Agregar tarea</button>

                </form>
            </section>

            <section id="tasksList" class="sectionsTask">

            </section>
        </div>

    <div id="editModal" class="modal hidden">
        <div class="modal-content">
            <h3>Editar Tarea</h3>

            <form id="editTaskForm">
                <input type="text" id="editTitle" placeholder="Nombre"><br><br>
                <input type="text" id="editDescription" placeholder="Descripción"><br><br>
                <label for="taskState">Seleccione Estado:</label> 
                    <select type="taskState" id="taskState">                            
                        <option value="progreso">En progreso</option>
                        <option value="terminada">Terminada</option>                
                    </select>              

                <button type="submit">Guardar cambios</button>

                <button type="button" id="closeModal">Cancelar</button>

            </form>
        </div>
    </div>
    ` 



    app.appendChild(dashboardUser);

    //Button
    document.addEventListener("click", e => {
        if (e.target.id === "logoutBtn") {
            logout();
        }
    });

}

//Admin view
export function renderAdminPage(name) {
    app.innerHTML = ""
    const dashboardAdmin = document.createElement("section");
    dashboardAdmin.classList.add("dashboardAdmin");
    dashboardAdmin.innerHTML = `
        <div id="saludoLogout">
            <p id="">Bienvenido ${name}</p>

            <button id="logoutBtn" type="button">Cerrar sesión</button>

        </div>

        <div id="requestsTasks"> 
            <section id="requests" class="sectionsTask">
                <p>Registrar tarea</p>
            </section>

            <section id="tasksRegister" class="sectionsTask">

                <button id="togleRegisterTask" type="button">Nueva tarea</button>

                <form id="formTasksRegister" style="display: none;">

                    <label for="taskName"> Título: </label>
                    <input id="taskName" type="text"><br><br>

                    <label for="taskDesc">Descripción: </label>
                    <input id="taskDesc" type="text"><br><br>

                    <label for="taskState">Seleccione Estado:</label> 
                        <select type="taskState" id="taskState">                            
                            <option value="progreso">En progreso</option>
                            <option value="terminada">Terminada</option>                
                        </select> 

                    <button id="submitTask" type="submit">Agregar tarea</button>

                </form>
            </section>

            <section id="tasksList" class="sectionsTask">

            </section>
        </div>

    <div id="editModal" class="modal hidden">
        <div class="modal-content">
            <h3>Editar Tarea</h3>

            <form id="editTaskForm">
                <input type="text" id="editTitle" placeholder="Nombre"><br><br>
                <input type="text" id="editDescription" placeholder="Descripción"><br><br>
                <label for="taskState">Seleccione Estado:</label> 
                    <select type="taskState" id="taskState">                            
                        <option value="progreso">En progreso</option>
                        <option value="terminada">Terminada</option>                
                    </select>              

                <button type="submit">Guardar cambios</button>

                <button type="button" id="closeModal">Cancelar</button>

            </form>
        </div>
    </div>
    `
    app.appendChild(dashboardAdmin);

    const tasksList = document.getElementById("tasksList")
    state.tasks.forEach(task => {
        const article = document.createElement("article")
        article.classList.add("eachTask")
        article.innerHTML = `       
        <p id="taskTitle">${task.title}</p>
        <p id="taskDescription">${task.description}</p>       
        <button class="editTask" data-id="${task.id}" type="button">Editar tarea</button>
        <button class="deleteTask" data-id="${task.id}" type="button">Elimiar tarea</button>

    `
        tasksList.appendChild(article)
    })

    //Button
    document.addEventListener("click", e => {
    if (e.target.id === "logoutBtn") {
        renderLogin();
        }
    });
}

function openEditModal(id) {
    const modal = document.getElementById("editModal");
    modal.classList.remove("hidden");

    const task = state.tasks.find(t => t.id === id);

    taskIdEditing = id;

    document.getElementById("editTitle").value = task.title;
    document.getElementById("editDesc").value = task.description;    
}

