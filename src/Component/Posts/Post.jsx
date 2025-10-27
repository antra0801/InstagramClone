import React from 'react';
import '../MiddleSide.css'
import story from '/src/story.json'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ModeCommentOutlinedIcon from '@mui/icons-material/ModeCommentOutlined';
import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';

const Post = () => {

    const storyobj = story.story;

    // console.log(storyobj);

    return (
        <div className="post">
            <div className="postInfo">
                <img className="postInfoImg" src="src/assets/alia.jpg" alt="img" />
                <div className="postInfoUserName">helloBuddy</div>
                <div className="timimgInfo">• 6 min</div>
            </div>
            <div className="postImg">
                <img className="postImage" src="src/assets/katrina.jpg" alt="meme" />
            </div>
            <div className="iconsBlock">
                <div className="leftIcon">
                    <FavoriteBorderIcon sx={{ fontSize: "25px" }} />
                    <ModeCommentOutlinedIcon sx={{ fontSize: "25px" }} />
                    <SendOutlinedIcon sx={{ fontSize: "25px" }} />
                </div>

                <div className="rightIcon">
                    <BookmarkBorderOutlinedIcon sx={{ fontSize: "25px" }} />
                </div>
            </div>
            <div className="likeSection">
                <div className="imagesLike">
                    <img className="likeImg" src="src/assets/meme1.jpg" alt="likeImg" />
                    <img className="likeImg2" src="src/assets/meme1.jpg" alt="likeImg2" />
                </div>
                <div className="noOfLikes">112,456 likes</div>
            </div>

            <div className="postAbout">
                <div className="postAboutName">TigerShroff</div>
                <div className="infoComment">Happy Mother's Day to my angel!!..</div>
            </div>
            <div className="noOfComments">View all 577 Comments</div>
            <div className="addComment">Add a comment...</div>
        </div>


    );
};

export default Post;
