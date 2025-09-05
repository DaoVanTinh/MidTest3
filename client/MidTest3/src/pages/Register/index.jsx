import React from "react";
import { Button, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import { register } from "../../services";
import { saveToLocalStorage } from "../../utils";
import { toast } from "react-hot-toast";

const Register = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const onFinish = async () => {
    try {
      const userName = form.getFieldValue("userName");
      const email = form.getFieldValue("email");
      const password = form.getFieldValue("password");

      const result = await register(userName, email, password);

      if (result.data.isSuccess === true) {
        toast.success("Dang ky thanh cong");
        saveToLocalStorage("token", JSON.stringify(result.data.token));
        navigate("/auth/login");
      } else {
        toast.error(result.data.message || "Dang ky that bai");
      }
    } catch (error) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Dang ky that bai");
        console.log(error);
      }
    }
  };

  return (
    <div
      style={{
        marginTop: "20px",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>Đăng ký</h1>
        <Form
          form={form}
          name="register"
          labelCol={{ span: 8 }}
          wrapperCol={{ span: 16 }}
          style={{ maxWidth: 600 }}
          onFinish={onFinish}
          autoComplete="off"
        >
          <Form.Item
            label="Tên người dùng"
            name="userName"
            rules={[{ required: true, message: "Phải nhập tên người dùng!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true, message: "Phải nhập email!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Phải nhập mật khẩu!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 8, span: 16 }}>
            <Button type="primary" htmlType="submit">
              Đăng ký
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default Register;
