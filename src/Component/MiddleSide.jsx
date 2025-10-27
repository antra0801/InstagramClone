import React from 'react';
import './MiddleSide.css'
import story from '../story.json'
// import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
// import ModeCommentOutlinedIcon from '@mui/icons-material/ModeCommentOutlined';
// import SendOutlinedIcon from '@mui/icons-material/SendOutlined';
// import BookmarkBorderOutlinedIcon from '@mui/icons-material/BookmarkBorderOutlined';
import Post from './Posts/Post.jsx';

const MiddleSide = () => {

    const storyobj = story.story;

    // console.log(storyobj);

    return (
        <div className="middleHomeSide">
            <div className="storyBlock">

                {storyobj?.map((item, idx) => {
                    // console.log(item);

                    return (
                        <div className="storyParticular" key={idx}>
                            <div className="imageDiv">
                                <img className="statusImg" src={item.imageUrl} alt="" />
                            </div>
                            <div className="profileName">{item.profileName}</div>
                        </div>
                    )
                })
                }
            </div>


            <div className="postSection">
               <Post/>
               <Post/>
               <Post/>
               <Post/>
               <Post/>
               <Post/>

            </div>
        </div>
    );
};

export default MiddleSide;
