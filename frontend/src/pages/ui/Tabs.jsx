"use client";
import React, { useState } from "react";

function Tabs({ defaultValue, children, className }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  // Clone children and pass props
  return (
    <div className={`flex flex-col gap-2 ${className || ""}`}>
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
}

function TabsList({ children, className, activeTab, setActiveTab }) {
  return (
    <div
      className={`bg-gray-100 text-gray-600 inline-flex h-9 w-fit items-center justify-center rounded-xl p-[3px] flex ${className || ""}`}
    >
      {React.Children.map(children, (child) =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </div>
  );
}

function TabsTrigger({ value, children, className, activeTab, setActiveTab }) {
  const isActive = activeTab === value;
  return (
    <button
      onClick={() => setActiveTab(value)}
      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-transparent px-4 py-1 text-sm font-medium transition-colors whitespace-nowrap
        ${isActive ? "bg-white text-black shadow" : "text-gray-500 hover:text-black"} 
        ${className || ""}`}
    >
      {children}
    </button>
  );
}

function TabsContent({ value, children, className, activeTab }) {
  if (activeTab !== value) return null;
  return <div className={`flex-1 ${className || ""}`}>{children}</div>;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
