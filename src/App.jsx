import React from "react";
import SideBar from "./components/SideBar";
import Header from "./components/Header";
import FilterPage from "./pages/FilterPage";

const App = () => {
  return (
    <div className="flex">
      <SideBar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="w-full min-h-screen py-16">
          <FilterPage />
        </main>
      </div>
    </div>
  );
};

export default App;
