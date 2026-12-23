import * as React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { ApplinksRoutes } from "../../../routes/AppRouter";
import { Link } from "react-router-dom";

export const DrawerEM = ({ open, toggle }) => {
  const DrawerList = (
    <Box
      sx={{ width: 250, height: "100%", paddingLeft: 3, backgroundColor: "var(--sc_bg)" }}
      role="presentation"
      onClick={toggle(false)}
    >
      <List>
        {ApplinksRoutes.map((item, index) => {
          if (item.title === "About") {
            return (
              <>
                <ListItem key={item.title} disablePadding>
                  <Link to={`${item.url}`} className="tdn blk">
                    <ListItemButton>
                      <ListItemText primary={item.title} />
                    </ListItemButton>
                  </Link>
                </ListItem>

                {item.children.map((sublink) => (
                  <Box sx={{ paddingLeft: 3 }}>
                    <ListItem key={sublink.title} disablePadding>
                      <Link
                        to={`${item.url}${sublink.url}`}
                        className="tdn blk"
                      >
                        <ListItemButton>
                          <ListItemText primary={sublink.title} />
                        </ListItemButton>
                      </Link>
                    </ListItem>
                  </Box>
                ))}
              </>
            );
          } else {
            return (
              <ListItem key={item.title} disablePadding>
                <Link to={`${item.url}`} className="tdn blk">
                  <ListItemButton>
                    <ListItemText primary={item.title} />
                  </ListItemButton>
                </Link>
              </ListItem>
            );
          }
        })}
      </List>
    </Box>
  );

  return (
    <div>
      {/* <Button onClick={toggleDrawer(true)}>Open drawer</Button> */}
      <Drawer open={open} onClose={toggle(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
};
