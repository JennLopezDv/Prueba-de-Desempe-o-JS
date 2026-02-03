import { state } from "../data/state.js";

const url = "http://localhost:3000";


//Function to get all tasks.
export async function getAllTasks(){
    try {
        const resp = await fetch(`${url}/tasks`)

        if(!resp.ok) throw new Error("No fue posible consultar las tareas.")
        const data = await resp.json();
        state.tasks = data;
        console.log(state.tasks)

    } catch (error) {
        console.error(error)
    }
}

//Function to create task.
export async function createTasks(task) {
    try {
        const resp = await fetch(`${url}/tasks`,{
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(task)
        });
        
        if (!resp.ok) throw new Error("Error. No se pudo crear la tarea.")
        
        //Update the local state, without reloading   
        const newTask = await resp.json();
        state.tasks.push(newTask);

        console.log("Tarea creada con éxito", newTask)
        return newTask;
        
    } catch (error) {
        console.error("Error en postTask: ", error)
    }
}

//Function to update task.
export async function updateTask(id, updatedfields) {
    try {
        const res = await fetch(`${url}/tasks/${id}`, {
            method: 'PATCH', 
            headers: {
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(updatedfields)
        });

        if(!res.ok){
            throw new Error("No fue posible actualizar la tarea");
        }

        const updatedTask = await res.json();

        const index = state.tasks.findIndex(t => t.id === id);
        if (index !== -1) {
            state.tasks[index] = updatedTask;
        }

        console.log("Tarea actualizada con éxito", updatedTask)
        return updatedTask;
        
    } catch (error) {
        console.error("Error en patchProduct:", error)
    }
}

//Function to delete task.
export async function deleteTask(id) {
    try {
        const response = await fetch(`${url}/tasks/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) throw new Error("No se pudo eliminar la tarea")
        
        state.tasks = state.tasks.filter(t => t.id !== id);

        console.log("Tarea eliminada con éxito")
        
    } catch (error) {
        console.error("Error en deleteTask:", error);
        
    }
    
}
