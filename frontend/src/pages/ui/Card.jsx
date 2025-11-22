import React from "react";

function Card({ className = "", ...props }) {
  return (
    <div
      className={`bg-white text-gray-900 flex flex-col gap-6 rounded-xl border shadow-sm ${className}`}
      {...props}
    />
  );
}

function CardHeader({ className = "", ...props }) {
  return (
    <div
      className={`grid grid-rows-[auto_auto] items-start gap-2 px-6 pt-6 ${className}`}
      {...props}
    />
  );
}

function CardTitle({ className = "", ...props }) {
  return (
    <h4 className={`text-lg font-semibold leading-none ${className}`} {...props} />
  );
}

function CardDescription({ className = "", ...props }) {
  return (
    <p className={`text-sm text-gray-500 ${className}`} {...props} />
  );
}

function CardAction({ className = "", ...props }) {
  return (
    <div className={`ml-auto self-start ${className}`} {...props} />
  );
}

function CardContent({ className = "", ...props }) {
  return (
    <div className={`px-6 pb-6 ${className}`} {...props} />
  );
}

function CardFooter({ className = "", ...props }) {
  return (
    <div className={`flex items-center px-6 pb-6 pt-4 border-t ${className}`} {...props} />
  );
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
};
