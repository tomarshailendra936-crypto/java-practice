// import FunctionBased from "./AllTopics/01_TypesOfComponents/FunctionBased";
// import ClassBased from "./AllTopics/01_TypesOfComponents/ClassBased";
// import StatesInFBC from "./AllTopics/02_States/StateInFBC";
// import ControlledForms1 from "./AllTopics/08_Forms/ControlledForms1";
// import ControlledForms2 from "./AllTopics/08_Forms/ControlledForms2";
// import ContextProvider from "./TodoApp/ContextProvider";
// import TodoWrapper from "./TodoApp/TodoWrapper";
// import TailwindPractice1 from "./AllTopics/10_TailwindCSS/TailwindPractice1";
import React, { useState } from "react";
import "./index.css";
// import UncontrolledForms from "./AllTopics/08_Forms/UncontrolledForms";
// import ParentHoc from "./AllTopics/17_Hoc/ParentHoc";
// import Dashboard from "./AllTopics/16_Routing/Dashboard";
// import ReduxCounter from "./AllTopics/18_Redux/ReduxCounter";
// import VirtualisedList from "./AllTopics/19_Virtualization/VirtualisedList";
// import CrudApp from "./AllTopics/20_CrudApp/CrudApp";
import Form from "./Form";
import AllUser from "./AllUser";
// import Todos from "./AllTopics/12_Fetch/Todos";
// import MemoExample from "./AllTopics/15_MemoAndCallback/MemoExample";

const App = () => {
  const [users, setUsers] = useState([]);

  const addUser = (user) => {
    setUsers([...users, user]);
  };

  return (
    <>
      {/* <FunctionBased />
        <ClassBased />
        <StatesInFBC />
        <ControlledForms1 /> */}
      {/* <ControlledForms2 /> */}
      {/* <ContextProvider><TodoWrapper /></ContextProvider>
       */}
      {/* <TailwindPractice1 /> */}
      {/* <UncontrolledForms /> */}
      {/* <Todos /> */}
      {/* <MemoExample /> */}
      {/* <Dashboard /> */}
      {/* <ReduxCounter /> */}
      {/* <VirtualisedList /> */}
      {/* <CrudApp /> */}
      <Form addUser={addUser} />
      <AllUser users={users} />
    </>
  );
};
export default App;
