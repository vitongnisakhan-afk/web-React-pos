import React, { useEffect, useState } from "react";
import { Button, Table, Tag, Space, Modal, Form, Input, Select, message } from "antd"; 
import { Outlet } from "react-router-dom";
import { request } from "../../util/helper";
import { MdDelete, MdEdit, MdAdd } from "react-icons/md";

const { Option } = Select;

function CategoryPage() {
  const [list, setList] = useState([]);
  // 📍 កែតម្រូវ៖ ប្រើ openModal ជំនួស visibleModal
  const [openModal, setOpenModal] = useState(false); 
  const [categoryForm] = Form.useForm();
  const [searchText, setSearchText] = useState("");

  // 1. Fetch category list
  const getList = async () => {
    try {
      const res = await request("category", "get");
      if (res && res.list) setList(res.list);
    } catch (error) {
      console.error("Failed to fetch category list:", error);
      message.error("Failed to load category list.");
    }
  };

  useEffect(() => {
    getList();
  }, []);

  // 2. New category
  const handleNew = () => {
    categoryForm.resetFields();
    // 📍 កែតម្រូវ
    setOpenModal(true); 
  };

  // 3. Edit category
  const handleEdit = (record) => {
    categoryForm.setFieldsValue(record);
    // 📍 កែតម្រូវ
    setOpenModal(true);
  };

  // 4. Delete category (ត្រូវបានកែលម្អដើម្បីដោះស្រាយ Promise)
  const handleDelete = (record) => {
    Modal.confirm({
      title: `លុប Category`,
      content: `តើអ្នកចង់លុប "${record.Name}" មែនទេ?`,
      okText: 'យល់ព្រម',
      cancelText: 'បោះបង់',
      okType: 'danger',
      icon: null,
      onOk: async () => {
        try {
          const res = await request("category", "DELETE", { Id: record.Id });
          if (res && res.message) {
            message.success(res.message);
            getList();
            return Promise.resolve();
          } 
            // ករណី API ឆ្លើយតបជោគជ័យ តែគ្មាន message
            getList();
            return Promise.resolve();
        } catch (error) {
          console.error("Delete failed:", error);
          message.error("Failed to delete category. Check network connection.");
          return Promise.reject();
        }
      },
    });
  };

  // 5. Save modal (new/edit)
  const handleModalOk = async () => {
    try {
      const values = await categoryForm.validateFields();
      let res;
      if (values.Id) {
        res = await request("category", "PUT", values);
      } else {
        res = await request("category", "POST", values);
      }
      if (res && res.message) {
        message.success(res.message);
        // 📍 កែតម្រូវ
        setOpenModal(false); 
        getList();
      } else if (res && res.error) {
        message.error(res.error);
      } else {
        message.warning("Operation successful, but no confirmation message.");
        // 📍 កែតម្រូវ
        setOpenModal(false);
        getList();
      }
    } catch (errorInfo) {
      message.error("សូមបញ្ចូលទិន្នន័យឲ្យត្រឹមត្រូវ!");
    }
  };

  // 📍 កែតម្រូវ
  const handleModalCancel = () => setOpenModal(false);

  // 6. Filtered list for search
  const filteredList = list.filter(item =>
    item.Name && item.Name.toLowerCase().includes(searchText.toLowerCase()) 
  );

  const columns = [
    {
      title: "No",
      key: "No",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Name",
      key: "Name",
      dataIndex: "Name",
      sorter: (a, b) => a.Name.localeCompare(b.Name), 
    },
    {
      title: "Description",
      key: "Description",
      dataIndex: "Description",
    },
    {
      title: "Status",
      key: "Status",
      dataIndex: "Status",
      render: (Status) =>
        Status === 1 ? <Tag color="green">Active</Tag> : <Tag color="red">InActive</Tag>,
      filters: [
          { text: 'Active', value: 1 },
          { text: 'InActive', value: 0 },
      ],
      onFilter: (value, record) => record.Status === value,
    },
    {
      title: "Action",
      key: "Action",
      render: (text, record) => (
        <Space>
          <Button 
              type="primary" 
              icon={<MdEdit />} 
              onClick={() => handleEdit(record)} 
          />
          <Button 
              type="primary" 
              icon={<MdDelete />} 
              danger 
              onClick={() => handleDelete(record)} 
          />
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: "#fff" }}>
      <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between" }}>
        <Button type="primary" icon={<MdAdd />} onClick={handleNew}>
          New
        </Button>
        <Input
          placeholder="Search by name"
          style={{ width: 250 }}
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <Table
        rowKey="Id"
        dataSource={filteredList}
        columns={columns}
        pagination={{ pageSize: 5 }}
        bordered
      />

      <Modal
        title="Category Form"
        // 📍 ប្រើ openModal state
        open={openModal} 
        onOk={handleModalOk}
        onCancel={handleModalCancel}
        okText="Save"
      >
        <Form form={categoryForm} layout="vertical">
          <Form.Item name="Id" hidden />

          <Form.Item
            name="Name"
            label="Category Name"
            rules={[{ required: true, message: "សូមបញ្ចូលឈ្មោះ Category!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item name="Description" label="Description">
            <Input.TextArea />
          </Form.Item>

          <Form.Item
            name="Status"
            label="Status"
            initialValue={1}
            rules={[{ required: true, message: "សូមជ្រើសរើស Status!" }]}
          >
            <Select>
              <Option value={1}>Active</Option>
              <Option value={0}>InActive</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      <div style={{ marginTop: 20 }}>
        <Outlet />
      </div>
    </div>
  );
}

export default CategoryPage;