import './LeftSide.css';
import React from 'react';
import Profile from '../assets/ProfileImg.jpg'
import instaLogo from '../assets/instagram.png'
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import ExploreOutlinedIcon from '@mui/icons-material/ExploreOutlined';
import MusicVideoIcon from '@mui/icons-material/MusicVideo';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import AddBoxOutlinedIcon from '@mui/icons-material/AddBoxOutlined';
import GestureOutlinedIcon from '@mui/icons-material/GestureOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';

const LeftSide = () => {
    return (
        <div className="leftSidePart">
            <div className="logoPart">
                <img className="logoImg" src={instaLogo} alt="instagram" />
            </div>

            <div className="navLinkPart">
                <div className="navLink">
                    <HomeIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Home</div>
                </div>
                <div className="navLink">
                    <SearchIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Search</div>
                </div>
                <div className="navLink">
                    <ExploreOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Explore</div>
                </div>
                <div className="navLink">
                    <MusicVideoIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Reels</div>
                </div>
                <div className="navLink">
                    <MailOutlineIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Messages</div>
                </div>
                <div className="navLink">
                    <FavoriteBorderIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Notifications</div>
                </div>
                <div className="navLink">
                    <AddBoxOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                    <div className="navName">Create</div>
                </div>
                <div className="navLink">
                    <img className="profile" src={Profile} alt="profile Img" />
                    <div className="navName">Profile</div>
                </div>

                <div className="belowPart">
                    <div className="navLink">
                        <GestureOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                        <div className="navName">Threads</div>
                    </div>
                    <div className="navLink">
                        <MenuOutlinedIcon sx={{ fontSize: "30px", margin: "0 20px 0 0" }} />
                        <div className="navName">More</div>
                    </div>

                </div>

            </div>
        </div>

    )
}


export default LeftSide

