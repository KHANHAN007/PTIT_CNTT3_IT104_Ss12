import TodoHeader from "./components/TodoHeader";
import TodoForm from "./components/TodoForm";
import TodoTabs from "./components/TodoTabs";
import TodoList from "./components/TodoList";

const TodoLayout = () => {
  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <TodoHeader />
                <TodoForm />
                <TodoTabs />
                <div className="tab-content">
                  <div className="tab-pane fade show active">
                    <TodoList />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TodoLayout;
