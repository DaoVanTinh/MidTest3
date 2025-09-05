import React from "react";
import { Button, Form, Input } from "antd";
import { createPost } from "../../services";
import toast from "react-hot-toast";

const AddEditPost = () => {
  const [form] = Form.useForm();

  const onFinish = async (values) => {
    try {
      const result = await createPost({ content: values.content });

      if (result.data.isSuccess) {
        toast.success("Tao post thanh cong");
        form.resetFields();
      } else {
        toast.error(result.data.message || "Tao post that bai");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <Form
        form={form}
        name="createPostForm"
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item
          label="Content"
          name="content"
          rules={[{ required: true, message: "Phai nhap noi dung" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Gửi{" "}
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default AddEditPost;
