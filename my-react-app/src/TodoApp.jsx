import React, { useState, useMemo } from "react";
import "./TodoApp.css";

/*
Chức năng Tab
Mỗi khi chuyển qua Tab, sẽ hiển thị tương ứng với Tab
(Bắt buộc phải hiển thị bằng dữ liệu, nếu không -> 0 điểm bài kiểm tra)
		+ All: Hiển thị tất cả (0.5đ)
		+ Active: Đang thực hiện (0.5đ)
		+ Completed: Đã thực hiện (0.5đ)
Chức năng thêm Task
+ Chức năng này chỉ sử dụng được trong Tab ALL và Active (0.5đ)
	+ Khi submit form Add, sẽ hiển thị task dưới danh sách, với trạng thái mặc định active: true (1đ)
Chức năng xoá Task
Chức năng này chỉ có thế sử dụng ở Tab Completed, dành cho những task đã completed
+ Có thể xóa từng 1 Task đã completed (0.5đ)
+ Xóa tất cả Task  đã completed (0.5đ)
Tick done cho Task (3đ)
+ Khi thực hiện tick vào check box task, chuyển đổi active -> false và sẽ bị gạch ngang như giao diện mẫu
+ Nếu task đã làm completed, tức active là false -> đổi thành true và bỏ gạch ngang
*/

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Học React basics", active: true },
    { id: 2, text: "Làm bài tập todo app", active: false },
    { id: 3, text: "Đọc tài liệu", active: true },
  ]);

  const [tab, setTab] = useState("all");
  const [newText, setNewText] = useState("");

  const allTasks = tasks;
  const activeTasks = useMemo(() => tasks.filter((t) => t.active), [tasks]);
  const completedTasks = useMemo(() => tasks.filter((t) => !t.active), [tasks]);

  const nextId = () => (tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1);

  function handleAdd(e) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;
    const newTask = { id: nextId(), text, active: true };
    setTasks((p) => [newTask, ...p]);
    setNewText("");
  }

  function toggleTask(id) {
    setTasks((p) => p.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));
  }

  function deleteTask(id) {
    setTasks((p) => p.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTasks((p) => p.filter((t) => t.active));
  }

  const visible = useMemo(() => {
    if (tab === "all") return allTasks;
    if (tab === "active") return activeTasks;
    return completedTasks;
  }, [tab, allTasks, activeTasks, completedTasks]);

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <h1>Todo App</h1>
        </header>

        <nav className="tabs" role="tablist">
          <button className={tab === "all" ? "tab active" : "tab"} onClick={() => setTab("all")}>
            All ({allTasks.length})
          </button>
          <button className={tab === "active" ? "tab active" : "tab"} onClick={() => setTab("active")}>
            Active ({activeTasks.length})
          </button>
          <button
            className={tab === "completed" ? "tab active" : "tab"}
            onClick={() => setTab("completed")}
          >
            Completed ({completedTasks.length})
          </button>
        </nav>

        {(tab === "all" || tab === "active") && (
          <form className="add-form" onSubmit={handleAdd}>
            <input
              className="input"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="Nhập task rồi Enter"
              aria-label="New task"
            />
            <button className="btn" type="submit">Add</button>
          </form>
        )}

        <div className="list">
          {visible.length === 0 ? (
            <div className="empty">Không có task nào để hiển thị.</div>
          ) : (
            <ul>
              {visible.map((t) => (
                <li key={t.id} className="item">
                  <label className="item-left">
                    <input
                      type="checkbox"
                      checked={!t.active}
                      onChange={() => toggleTask(t.id)}
                    />
                    <span className={t.active ? "text" : "text done"}>{t.text}</span>
                  </label>


                  {tab === "completed" && (
                    <div className="item-right">
                      <button className="del" onClick={() => deleteTask(t.id)}>Xóa</button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {tab === "completed" && completedTasks.length > 0 && (
          <div className="footer">
            <div>{completedTasks.length} task đã hoàn thành</div>
            <div>
              <button className="btn-danger" onClick={clearCompleted}>
                Xóa tất cả completed
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
