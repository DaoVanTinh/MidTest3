import React, { useState, useEffect } from "react";
import { Breadcrumb, Button, Table, Input, Space } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { getPosts, updatePost } from "../../services/index";
import toast from "react-hot-toast";

const PostManagement = () => {
  const [posts, setPosts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editingContent, setEditingContent] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const apiKey = "abcd123";
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await getPosts();
      if (res.data.isSuccess) {
        setPosts(res.data.data);
      } else {
        setPosts([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleEdit = (post) => {
    setEditingId(post._id);
    setEditingContent(post.content);
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditingContent("");
  };

  const handleSave = async (postId) => {
    try {
      const res = await updatePost(postId, { content: editingContent }, apiKey);
      toast.success("Cap nhat thanh cong");
      setPosts((prev) =>
        prev.map((p) =>
          p._id === postId ? { ...p, content: editingContent } : p
        )
      );
      setEditingId(null);
      setEditingContent("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    toast.success("Dang xuat thanh cong");
    navigate("/auth/login");
  };

  const columns = [
    {
      title: "Nội dung bài viết",
      dataIndex: "content",
      render: (text, record) => {
        if (editingId === record._id) {
          return (
            <Input
              value={editingContent}
              onChange={(e) => setEditingContent(e.target.value)}
            />
          );
        }
        return text;
      },
    },
    {
      title: "Email người tạo",
      dataIndex: "userId",
      key: "userId",
      render: (user) => <>{user?.email || "Không rõ"}</>,
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => {
        if (editingId === record._id) {
          return (
            <Space>
              <Button type="primary" onClick={() => handleSave(record._id)}>
                Luu{" "}
              </Button>
              <Button onClick={handleCancel}>Hủy</Button>
            </Space>
          );
        }
        return <Button onClick={() => handleEdit(record)}>Sửa bài đăng</Button>;
      },
    },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Breadcrumb items={[{ title: "Post Management" }]} />
        <Space>
          {!isLoggedIn ? (
            <>
              <Button>
                <Link to="/auth/login">Đăng nhập</Link>
              </Button>
              <Button>
                <Link to="/auth/register">Đăng ký</Link>
              </Button>
            </>
          ) : (
            <Button onClick={handleLogout}>Đăng xuất</Button>
          )}
        </Space>
      </div>

      <Button type="primary" style={{ marginTop: "10px" }}>
        <Link to={"/add-post"}>Thêm bài đăng</Link>
      </Button>

      <Table
        style={{ marginTop: "10px" }}
        dataSource={Array.isArray(posts) ? posts : []}
        columns={columns}
        rowKey="_id"
        pagination={false}
      />
    </div>
  );
};

export default PostManagement;
