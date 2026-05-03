import React, { useState } from 'react';
import { PieChartOutlined } from '@ant-design/icons'; 
import { Layout, Menu, Input, theme } from 'antd';
import { Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";
import Logo from "../../assets/ITCAM.JPG";
import img from "../../assets/img.jpg";
import { IoIosNotifications } from "react-icons/io";
import { MdOutlineMailOutline } from "react-icons/md";
const { Content, Sider } = Layout;
const { Search } = Input;

const items = [
  { key: "", label: "Dashboard", icon: <PieChartOutlined /> },
  { key: "Employee", label: "Employee", icon: <PieChartOutlined /> },
  { key: "Customer", label: "Customer", icon: <PieChartOutlined /> },
  {
    key: "Product",
    label: "Product",
    icon: <PieChartOutlined />,
    children: [
      { key: "Product/category", label: "Category", icon: <PieChartOutlined /> },
      { key: "Product/category1", label: "Stock", icon: <PieChartOutlined /> },
      { key: "Product/category2", label: "Stock1", icon: <PieChartOutlined /> },
    ],
  },
];

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  const navigate = useNavigate();

  const onClickMenu = (item) => {
    navigate(item.key);
  };

  // ✅ Search function
  const onSearch = (value) => {
    console.log("Searching:", value);
    // TODO: បងអាច filter data table / list នៅទីនេះ
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider collapsible collapsed={collapsed} onCollapse={setCollapsed}>
        <div className="demo-logo-vertical" />
        <Menu theme="dark" mode="inline" items={items} onClick={onClickMenu} />
      </Sider>
      <Layout>
        <div className="admin-header">
          <div className="admin-header-g1">
            <div>
              <img className="admin-logo" src={Logo} alt="Logo" />
            </div>
            <div>
              <div className="txt-brand-name">ITCAM</div>
              <div>ITCAM Buil IT Skil</div>
            </div>

            <Search
              
              onSearch={onSearch}
              enterButton
              style={{ width: 180, marginTop: 10 }}
              placeholder="input search"

            />
          </div>
          <div className="admin-header-g2">
           < IoIosNotifications className="icon-notify"/>
            < MdOutlineMailOutline className="icon-email"/>
            
            <div>
              <div className="txt-username">BUON KAKADA</div>
              <div>admin</div>
            </div>
            <img className="img-user" src={img} alt="Logo" />
          </div>
        </div>

        <Content style={{ margin: '10px' }}>
          <div
              className="admin-body"
            style={{
           
              background: colorBgContainer,
              borderRadius: borderRadiusLG,
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;
