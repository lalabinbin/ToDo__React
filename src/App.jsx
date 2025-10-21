import { useEffect, useState } from "react";
import ToDoItem from "./components/ToDoItem";
import AddTaskMoreModal from "./components/AddTaskMoreModal";
import TodoHeader from "./components/TodoHeader";

function App() {
  //toàn bộ task sẵn có
  const [listToDo, setListToDo] = useState(
    JSON.parse(localStorage.getItem("listToDo")) || [
      { id: 1, title: "Learn React Hooks", completed: true },
      { id: 2, title: "Learn React Hooks", completed: true },
      { id: 3, title: "Learn React Router", completed: true },
    ]
  );
  // lưu nội dung title của task mới
  const [newTaskTitle, setNewTaskTitle] = useState("");
  // hiển thị modal thêm task
  const [showAddTaskMoreModal, setShowAddTaskMoreModal] = useState(false);
  // danh sách task đã lọc
  const [filter, setFilter] = useState(listToDo);
  // chế độ lọc hiện tại
  const [filterMode, setFilterMode] = useState("All");
  // id của task đang chỉnh sửa
  const [editingId, setEditingId] = useState(null);
  // từ khóa tìm kiếm
  const [searchTerm, setSearchTerm] = useState("");
  //tính tổng số task
  const totalTask = listToDo.length;
  //tính tổng số task đã hoàn thành
  const totalCompleted = listToDo.filter((todo) => todo.completed).length;
  //tính tổng số task đang tiến hành
  const totalInProgress = listToDo.filter((todo) => !todo.completed).length;
  //tính phần trăm task đã hoàn thành
  const percentCompleted = Math.round((totalCompleted / totalTask) * 100);

  // Cập nhật danh sách lọc khi listToDo, filterMode hoặc searchTerm thay đổi
  useEffect(() => {
    let filtered = listToDo;
    if (filterMode === "Active") {
      filtered = listToDo.filter((todo) => !todo.completed);
    } else if (filterMode === "Completed") {
      filtered = listToDo.filter((todo) => todo.completed);
    }
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter((todo) =>
        todo.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilter(filtered);
  }, [listToDo, filterMode, searchTerm]);

  // thay đổi trạng thái hoàn thành của task
  const handleChangeStatus = (id) => {
    const newListToDo = listToDo.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setListToDo(newListToDo);
    localStorage.setItem("listToDo", JSON.stringify(newListToDo));
  };
  // thêm hoặc chỉnh sửa task
  const handleAddTask = () => {
    if (newTaskTitle.trim() === "") return;
    let newListToDo;
    if (editingId !== null) {
      // chỉnh sửa task
      newListToDo = listToDo.map((todo) =>
        todo.id === editingId ? { ...todo, title: newTaskTitle } : todo
      );
    } else {
      // thêm task mới
      const newTask = {
        id: Date.now(),
        title: newTaskTitle,
        completed: false,
      };
      newListToDo = [...listToDo, newTask];
    }
    setListToDo(newListToDo);
    localStorage.setItem("listToDo", JSON.stringify(newListToDo));
    setNewTaskTitle("");
    setShowAddTaskMoreModal(false);
  };

  const handleAll = () => setFilterMode("All");
  const handleActive = () => setFilterMode("Active");
  const handleCompleted = () => setFilterMode("Completed");
  const buttonEdit = (id) => {
    const todoToEdit = listToDo.find((t) => t.id === id);
    if (todoToEdit) {
      setNewTaskTitle(todoToEdit.title);
      setEditingId(id);
      setShowAddTaskMoreModal(true);
    }
  };
  const buttonDelete = (id) => {
    setListToDo(listToDo.filter((t) => t.id !== id));
    localStorage.setItem("listToDo", JSON.stringify(listToDo));
  };

  return (
    <>
      <div className="min-h-screen min-w-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-yellow-300 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none p-8 mb-8">
            <h1 className="text-[36px] font-black text-black mb-2 text-center">
              FUTURE TO DO LIST
            </h1>
            <p className="text-lg font-bold text-black text-center mb-6">
              Your mission control dashboard
            </p>

            <TodoHeader
              totalTask={totalTask}
              totalCompleted={totalCompleted}
              totalInProgress={totalInProgress}
              percentCompleted={percentCompleted}
            />

            <button
              onClick={() => setShowAddTaskMoreModal(true)}
              className="bg-green-300 w-full border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-none p-4 inline-block hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 cursor-pointer"
              type="button"
            >
              <p className="text-xl font-black text-black">Add New Task</p>
            </button>

            <div className="flex gap-3 mt-6">
              <button
                onClick={handleAll}
                className="px-4 w-full py-2 border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] bg-yellow-300 cursor-pointer"
              >
                All
              </button>
              <button
                onClick={handleActive}
                className="px-4 w-full bg-green-300 py-2 border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                Active
              </button>
              <button
                onClick={handleCompleted}
                className="px-4 bg-orange-300 py-2 w-full border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                Completed
              </button>
            </div>

            <input
              placeholder="Search tasks..."
              className="w-full mt-6 p-3 border-3 border-black shadow-[3px_3px_0px_#000] focus:outline-none bg-white placeholder-gray-400"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-4">
          {filter.map((todo) => (
            <ToDoItem
              key={todo.id}
              todo={todo}
              handleChangeStatus={handleChangeStatus}
              buttonEdit={buttonEdit}
              buttonDelete={buttonDelete}
            />
          ))}
        </div>

        {showAddTaskMoreModal && (
          <AddTaskMoreModal
            onClose={() => setShowAddTaskMoreModal(false)}
            setNewTaskTitle={setNewTaskTitle}
            handleAddTask={handleAddTask}
            newTaskTitle={newTaskTitle}
            isEdit={editingId !== null}
          />
        )}
      </div>
    </>
  );
}

export default App;
