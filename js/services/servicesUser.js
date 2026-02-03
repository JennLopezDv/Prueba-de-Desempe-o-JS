
import { state } from "../data/state.js";

const url = "http://localhost:3000"


//Function to get all users.
export async function getAllUsers(){
    try {
        const resp = await fetch(`${url}/users`)

        if(!resp.ok) throw new Error("No fue posible consultar los usuarios")
        const data = await resp.json();
        state.users = data;
        console.log(state.users)

    } catch (error) {
        console.error(error)
    }
}

//Function to create user.
export async function createUser(name, email, password, rol) {
    try {
        const resp = await fetch(`${url}/users`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nombre: name,
                email: email,
                password: password,
                role: rol
            })
        });
        
        if (!resp.ok) throw new Error("Error. No se pudo crear el usuario.")
        
        //Update the local state, without reloading   
        const newUser = await resp.json();
        state.users.push(newUser);

        console.log("Usuario creado con éxito", newUser)
        return newUser;
        
    } catch (error) {
        console.error("Error en postUser: ", error)
    }
}