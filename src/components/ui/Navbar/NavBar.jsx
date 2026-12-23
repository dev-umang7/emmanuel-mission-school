import React from "react";
import "./NavBar.scss";
import { Link, useLocation } from "react-router-dom";

import { Container, Grid } from "@mui/material";

const NavBar = ({ links = [] }) => {
  let { pathname } = useLocation();

  console.log("userid", pathname);

  console.log("links", links);

  return (
    <div className="navbar">
      <Container maxWidth="lg">
        <div className="navbar_tab">
          <ul className="lstn flx jcsb p0">
            {links.map((item) => (
              <Link
                to={`${item.url}`}
                className={`tdn cp navbar_tab-link ${
                  pathname === item.url ? "activetablink" : ""
                }`}
              >
                <li className="wht posrel parentNav">
                  {item.title}

                  <div className="flx flxdc posab childbox">
                    {item.children &&
                      item.children.map((li) => (
                        <>
                          <Link
                            to={`${item.url}${li.url}`}
                            className={`tdn cp wht`}
                          >
                            <div className="childNav ">{li.title}</div>
                          </Link>
                        </>
                      ))}
                  </div>
                </li>
              </Link>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
};

export default NavBar;
