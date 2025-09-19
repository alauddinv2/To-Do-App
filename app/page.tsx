"use client";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Checkbox } from "../components/ui/checkbox";
import { Card } from "../components/ui/card";
import { EditIcon } from "../components/ui/edit-icon";
import { DeleteIcon } from "../components/ui/delete-icon";

type Todo = {
	id: string;
	text: string;
	completed: boolean;
};

export default function TodoApp() {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [input, setInput] = useState("");
	const [editingId, setEditingId] = useState<string | null>(null);

	const addTodo = () => {
		if (!input.trim()) return;
		setTodos([
			...todos,
			{ id: Date.now().toString(), text: input, completed: false },
		]);
		setInput("");
	};

	const toggleTodo = (id: string) => {
		setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
	};


		const removeTodo = (id: string) => {
			setTodos(todos.filter(todo => todo.id !== id));
		};

		const startEdit = (id: string, text: string) => {
			setEditingId(id);
			setInput(text);
		};

		const saveEdit = (id: string) => {
			setTodos(todos.map(todo => todo.id === id ? { ...todo, text: input } : todo));
			setEditingId(null);
			setInput("");
		};

		const cancelEdit = () => {
			setEditingId(null);
			setInput("");
		};

	 return (
		 <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
			 <Card className="w-full max-w-md p-8 shadow-lg rounded-xl space-y-6 border border-gray-200">
				<h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center tracking-tight">To-Do List</h1>
				 <div className="flex gap-2">
					<Input
						value={input}
						onChange={e => setInput(e.target.value)}
						onKeyDown={e => {
							if (e.key === "Enter") {
								if (editingId) {
									saveEdit(editingId);
								} else {
									addTodo();
								}
							}
						}}
						placeholder={editingId ? "Edit task..." : "Add a new task..."}
						className="flex-1 border-gray-800 focus:border-gray-900 focus:ring-gray-900"
					/>
					 {editingId ? (
						 <>
							 <Button onClick={() => saveEdit(editingId)} className="bg-green-600 hover:bg-green-700 text-white font-semibold">Save</Button>
							 <Button onClick={cancelEdit} className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold">Cancel</Button>
						 </>
					 ) : (
						 <Button onClick={addTodo} className="bg-gray-800 hover:bg-gray-900 text-white font-semibold">Add</Button>
					 )}
				 </div>
				 <ul className="mt-6 space-y-3">
					 {todos.length === 0 ? (
						 <li className="text-center text-gray-400">No tasks yet. Add one above!</li>
					 ) : (
						 todos.map(todo => (
							 <li key={todo.id} className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm border border-gray-100">
								 <Checkbox checked={todo.completed} onCheckedChange={() => toggleTodo(todo.id)} className="accent-blue-600 mr-2" />
								 <div className="flex-1 min-w-0">
									 <span className={todo.completed ? "line-through text-gray-400 break-words" : "text-gray-700 break-words"} style={{wordBreak: 'break-word', display: 'block'}}>{todo.text}</span>
								 </div>
								 <div className="flex flex-shrink-0 gap-1 ml-2">
									 <Button variant="outline" size="icon" className="border-blue-300 text-blue-500 hover:bg-blue-50 p-2" onClick={() => startEdit(todo.id, todo.text)} aria-label="Edit">
										 <EditIcon className="w-4 h-4" />
									 </Button>
									<Button
										variant="outline"
										size="icon"
										onClick={() => removeTodo(todo.id)}
											className="border-red-400 text-red-500 hover:bg-red-50 p-2 rounded-md transition-all duration-150 focus:ring-2 focus:ring-red-200 focus:outline-none"
											aria-label="Delete"
										>
											<DeleteIcon className="w-6 h-6 text-red-500" />
									</Button>
								 </div>
							 </li>
						 ))
					 )}
				 </ul>
			 </Card>
		 </main>
	);
}