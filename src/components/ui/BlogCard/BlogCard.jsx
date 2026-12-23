import React from "react";
import "./BlogCard.scss";
import { blog_img } from "../../../assets";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";

const BlogCard = ({ goto = "#", img, title, rest = "black" }) => {
  return (
    <Box sx={{ margin: 2 }}>
      <div className={`blogcard ${rest}`}>
        {/* <Link to={`/blogs/${goto}`} className="tdn"> */}
        <a href={`/blogs/${goto}`} className="tdn">
          <div className="blogcard_img">
            <img src={img} alt="" className="w100 " />
          </div>

          <div className="blogcard_title tac bg_wht nobg">
            <h4 className={`p0 m0 fw700 blk`}>{title}</h4>
          </div>
        </a>
        {/* </Link> */}
      </div>
    </Box>
  );
};

export default BlogCard;
