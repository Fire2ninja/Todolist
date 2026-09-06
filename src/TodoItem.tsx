import { Trash } from "lucide-react";

type Priority = "Urgente" | "Moyenne" | "Basse";

type Todo = {
id: number;
text: string;
priority: Priority;
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected: boolean;
    onToggleSelected?: (id: number) => void;
}

const Todoitem = ({ todo, onDelete , isSelected , onToggleSelected }: Props) => {


    const isUrgent = todo.priority === "Urgente" ? "badge-error" : "";
    const isMedium = todo.priority === "Moyenne" ? "badge-warning" : "";
    

    return (
    <li className="p-3">
        <div className="flex justify-between items-center">
            <div className="flex items-center gap-2"> 
                <input 
                type="checkbox" defaultChecked 
                className="checkbox checkbox-primary checkbox-sm" 
                checked={isSelected}
                onChange={() => onToggleSelected?.(todo.id)}
                />
                <span className="text-md font-bold">
                <span>{todo.text}</span>
                </span>
                <span
                
                className={`badge badge-sm badge-soft 
                    ${isUrgent 
                    || isMedium|| "badge-success"}`}
                >

                    {todo.priority}
                </span>
            </div>
            <button
            type="button"
            onClick={onDelete}
                className="btn btn-sm btn-error btn-soft"
                >
                <Trash className="w-4 h-4"/>
            </button>
        </div>
    </li>
);
}

export default Todoitem;