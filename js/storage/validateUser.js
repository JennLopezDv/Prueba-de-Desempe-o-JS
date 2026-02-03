import { renderAdminPage, renderUserPage } from "../DOM/render.js";
import { createUser } from "../services/servicesUser.js";
import { state } from "../data/state.js"


//Function Validate Login.
export function validateLogin(email, password) {

    // We look directly for the user.
    const user = state.users.find(u => u.email === email && u.password === password);

    if (user) {
    state.currentUser = user;

    // Save session to localStorage.    
    localStorage.setItem("currentUser", JSON.stringify(user));
        if (user.role === "admin") {
            renderAdminPage(user.name);
        } else {
            renderUserPage(user.name);
        }
    } else {
        alert("Usuario o contraseña incorrectos");
    }
}; 

////Function Validate Register.
export function validateSignup(name, email, password, rol) {

    if (/\s/.test(password) || !password) {
        return alert("La contraseña no puede contener espacios");
    }

    const user = state.users.find(u => u.email === email);

    if (user) {
        return alert("Correo electrónico ya fue registrado");
    }

    createUser(name, email, password, rol);
}