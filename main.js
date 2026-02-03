import { getAllUsers } from "./js/services/servicesUser.js";
import { renderLogin, renderSignUp, renderUserPage, renderAdminPage } from "./js/DOM/render.js";
import { setUpListeners } from "./js/DOM/listeners.js";
import { state } from "./js/data/state.js";
import { getAllTasks } from "./js/services/servicesTask.js";


async function main() {
    await getAllUsers();
    await getAllTasks();

    const savedUser = localStorage.getItem("currentUser");

    if(savedUser){
        const user = JSON.parse(savedUser);
        state.currentUser = user;

        if (user.role === "admin"){
            renderAdminPage(user.name);            
        } else {
            renderUserPage(user.name);
        }

    } else{
        renderLogin();
    } 
       
    setUpListeners()
    
    
}

main()

