import React from "react";
import PropTypes from "prop-types";
import { useAuth } from "../context/AuthContext";
import Header from "./Header";
import Breadcrumb from "./Breadcrumb";
import LeftMenu from "./LeftMenu";
import "./Layout.css";

const Layout = ({
  children,
  showBreadcrumb = true,
  customBreadcrumbs = null,
  headerTitle = "Dashboard",
  showLogin = false,
  fullHeight = false,
}) => {
  const { isAuthenticated } = useAuth();

  return (
    <div className={`layout ${fullHeight ? "layout-fullheight" : ""}`}>
      <Header showLogin={showLogin || !isAuthenticated()} title={headerTitle} />

      {showBreadcrumb && <Breadcrumb customBreadcrumbs={customBreadcrumbs} />}

      <div className="layout-body">
        {isAuthenticated() && <LeftMenu />}
        <div className={`layout-content ${fullHeight ? "layout-content-fullheight" : ""}`}>{children}</div>
      </div>
    </div>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
  showBreadcrumb: PropTypes.bool,
  customBreadcrumbs: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      link: PropTypes.string,
    })
  ),
  headerTitle: PropTypes.string,
  showLogin: PropTypes.bool,
  fullHeight: PropTypes.bool,
};

export default Layout;
