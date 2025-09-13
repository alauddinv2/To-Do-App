"use client";
import { useState } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Checkbox } from "../components/ui/checkbox";
import { Card } from "../components/ui/card";

type Todo = {
	id: string;
	text: string;
	completed: boolean;
};

export default function TodoApp() {
	const [todos, setTodos] = useState<Todo[]>([]);
	const [input, setInput] = useState("");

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

	 return (
		 <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4">
			 <Card className="w-full max-w-md p-8 shadow-lg rounded-xl space-y-6 border border-gray-200">
			<h1 className="text-3xl font-extrabold text-gray-800 mb-6 text-center tracking-tight">To-Do List</h1>
				 <div className="flex gap-2">
					 <Input
						 value={input}
						 onChange={e => setInput(e.target.value)}
						 placeholder="Add a new task..."
						   className="flex-1 border-gray-800 focus:border-gray-900 focus:ring-gray-900"
					 />
					 <Button onClick={addTodo} className="bg-gray-800 hover:bg-gray-900 text-white font-semibold">Add</Button>
				 </div>
				 <ul className="mt-6 space-y-3">
					 {todos.length === 0 ? (
						 <li className="text-center text-gray-400">No tasks yet. Add one above!</li>
					 ) : (
						 todos.map(todo => (
							 <li key={todo.id} className="flex items-center gap-3 bg-white rounded-lg px-3 py-2 shadow-sm border border-gray-100">
								 <Checkbox checked={todo.completed} onCheckedChange={() => toggleTodo(todo.id)} className="accent-blue-600" />
								 <span className={todo.completed ? "line-through text-gray-400 flex-1" : "flex-1 text-gray-700"}>{todo.text}</span>
								 <Button variant="outline" size="sm" onClick={() => removeTodo(todo.id)} className="border-red-300 text-red-500 hover:bg-red-50">Delete</Button>
							 </li>
						 ))
					 )}
				 </ul>
			 </Card>
		 </main>
	);
}
