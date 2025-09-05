import { Routes, Route, Navigate } from "react-router-dom";
import NotFoundPage from "../pages/404Page";
import AddEditPost from "../pages/AddEditPost";
import NonAuthLayout from "../layouts/NonAuth";
import { getValueFromLocalStorage } from "../utils";
import MainLayout from "../layouts/MainLayout";
import Login from "../pages/Login";
import PostManagement from "../pages/PostManager";
import React from "react";
import Register from "../pages/Register";

const AppRouters = () => {
  const rawToken = getValueFromLocalStorage("token");
  const isAuthenticated = Boolean(rawToken);
  return (
    <Routes>
      <Route path="/auth" element={<NonAuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>

      {isAuthenticated && (
        <Route path="/" element={<MainLayout />}>
          <Route path="post-management" element={<PostManagement />} />
          <Route index element={<Navigate to="post-management" replace />} />
          <Route path="add-post" element={<AddEditPost />} />
        </Route>
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
export default AppRouters;
