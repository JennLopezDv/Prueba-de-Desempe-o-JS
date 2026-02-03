import { createTasks } from "../services/servicesTask.js";
import { state } from "../data/state.js";

export function validateTask(task){
    
    const existTask = state.tasks.find(t => t.title === t.tasktitle)
        if(existTask){
            alert("Esta tarea ya existe");
        }else{
            createTasks(task)
        }
}

