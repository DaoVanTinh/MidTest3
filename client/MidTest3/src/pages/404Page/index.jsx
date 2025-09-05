import { Button, Result } from "antd";
import React from "react";
import { useNavigate } from "react-router-dom";

function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Result
      status="404"
      title="404"
      subTitle="Xin lỗi, trang này không tồn tại"
      extra={
        <Button onClick={() => navigate("/auth/login")} type="primary">
          Quay về trang đăng nhập{" "}
        </Button>
      }
    />
  );
}

export default NotFoundPage;
