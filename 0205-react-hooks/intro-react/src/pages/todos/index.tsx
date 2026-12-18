import React, { useRef, useState } from "react";
import { PiMoonBold } from "react-icons/pi";

interface Todos {
  todo: string;
  location: string;
  date: string;
}

export default function TodosPage() {
  const inputTodo = useRef<HTMLInputElement>(null);
  const inputLocation = useRef<HTMLInputElement>(null);
  const inputDate = useRef<HTMLInputElement>(null);

  const [todos, setTodos] = useState<Todos[]>([]);

  const handleAddTodo = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const todo = inputTodo?.current?.value ?? "";
    const location = inputLocation?.current?.value ?? "";
    const date = inputDate?.current?.value ?? "";

    let todoExist = false;

    setTodos((prev) => [...prev, { todo, location, date }]);

    for (let i = 0; i < todos.length; i++) {
      if (todos[i].todo === todo && todos[i]?.date === date) {
        return alert(`anjing`);
      }

      // if (todoExist === true) {
      //   console.log(`asd`);
      // }
    }
  };
  return (
    <>
      {console.log(todos)}
      <div className="relative">
        {/* Header Image */}
        <div className="bg-[url(/images/header.png)] h-50 bg-center">
          <div className="bg-linear-to-t from-[#5596FF] to-[#AC2DEB] h-50 opacity-50"></div>
        </div>
        <div className="absolute top-12 px-6 w-full">
          {/* Header Title */}
          <div className="flex items-center justify-between">
            <h1 className="text-[40px] tracking-widest text-white font-bold">
              TODO
            </h1>
            <PiMoonBold className="text-4xl text-white" />
          </div>

          {/* Todo Input */}
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            {/* form todo */}
            <form
              onSubmit={handleAddTodo}
              className="py-3.5 px-5 flex flex-col items-center gap-3 "
            >
              <input
                ref={inputTodo}
                type="text"
                className="input border-none focus:ring-0 focus:outline-none"
                placeholder="Create a new to do list"
              />
              <input
                ref={inputLocation}
                type="text"
                className="input border-none focus:ring-0 focus:outline-none"
                placeholder="Location"
              />

              <input
                ref={inputDate}
                type="date"
                className="input border-none focus:ring-0 focus:outline-none"
                placeholder="Date"
              />

              <button
                type="submit"
                className="btn bg-green-500 text-white w-full mx-3 mb-3"
              >
                Add to do
              </button>
            </form>
          </div>

          {/* Todo List */}
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            {todos?.map((todo, index) => {
              return (
                <div
                  key={index}
                  className="p-6 flex items-center gap-6 border-b-2 border-gray-100"
                >
                  <input
                    type="radio"
                    name="radio-3"
                    className="radio radio-neutral"
                  />
                  <div>
                    <p>{todo?.todo}</p>
                    <p className="text-[14px] text-green-600">
                      {todo?.location}
                    </p>
                    <p>{todo?.date}</p>
                  </div>
                </div>
              );
            })}

            {/* Filter Section */}
            <div className="px-6 py-5 flex items-center text-[12px] justify-between text-gray-500">
              <p>5 Items Left</p>
              <span>Clear Completed</span>
            </div>
          </div>
          <div className="card w-81.75 bg-base-100 card-xs shadow-sm mt-10">
            <div className="flex justify-around text-[12px] text-gray-500 py-3.75 px-20">
              <span>All</span>
              <span>Completed</span>
              <span>Active</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
