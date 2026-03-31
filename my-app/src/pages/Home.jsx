import React from 'react';


import Labels from '../components/labels';

import { GridView, AccountCircle, Groups, Diversity3, AlternateEmail, Palette, Code, Settings, VideoCall, Image, AddReaction, Videocam, MoreHoriz, Favorite, FavoriteBorder, ChatBubbleOutline, Send, BookmarkBorderOutlined } from '@mui/icons-material';
import PostBar from '../components/input';

import Images from '../storage/unnamed.png'; 



export default function Home(){


 return (
        <div className="home-container">
            {/* Left Sidebar */}
            <aside className="sidebar left-sidebar">
               
             
                
               <Labels  icon={<GridView className="side-icon" style={{color:'white'}}/>}Label="Home"  className="sidelabels" style={{backgroundColor:'#136dec', borderRadius:'15px', color:'white'}} />
               
             
               <Labels  icon={<AccountCircle className="side-icon" />} Label="Profile"  className="sidelabels" />
 
               <Labels  icon={< Groups className="side-icon" />} Label="Friends"  className="sidelabels" />

               <Labels  icon={< Diversity3 className="side-icon" />} Label="Groups"  className="sidelabels" />

               <Labels  icon={<AlternateEmail  className="side-icon" />} Label="Messages"  className="sidelabels" />
             
             
              <hr />

         
             <h5> Your Shortcuts</h5>


               <Labels  icon={<Code className="side-icon" style={{backgroundColor:'#6366f1', borderRadius:'5px', padding: '3px'}} />} Label="Dev Community"  className="lowsidelabels" />
               <Labels  icon={<Palette className="side-icon" style={{backgroundColor:'#f97316', borderRadius:'5px', padding: '3px'}} />} Label="Design System" className="lowsidelabels" />







            </aside>

            {/* Center Content */}
            <main className="center-content">
               

               <div className='post-input'>
                     
                     <div className='upper-area'>

                        <Labels icon={<AccountCircle className="profile-inputIcon"/>} />
                        
                        <PostBar placeholder="What's happening, Alex?" className="input-area" />


                     </div>

                     <hr />

                     <div className='lower-area'>

                      <div className='expressions'>
                        <Labels  icon={<Image className="input-icon" style={{color:'#114185',fontSize: "1.8rem"}}/>}Label="Photo"  className=" inputlabels" style={{ color:'white'}} />
                        <Labels  icon={< Videocam className="input-icon" style={{color:'#FF3131',fontSize: "1.8rem"}}/>}Label="Video"  className=" inputlabels" style={{ color:'white'}} />
                        <Labels  icon={<AddReaction className="input-icon" style={{color:'#FFED29',fontSize: "1.8rem"}}/>}Label="Feeling"  className=" inputlabels" style={{ color:'white'}} />
                      </div>  
                     
                      <button> Post </button>

                     </div>



               </div>
                


              
              <div className='post'>

                 <div className='post-profile'>
                       
                       <div>

                          <Labels icon={<AccountCircle className="profile-inputIcon"/>} />

                          <span>
                                
                                <p>Sarah Miller</p>
                                <p>2 hours ago · Public</p>

                          </span>

                       </div>

                       <div>
                         
                          <MoreHoriz/>

                       </div>


                 </div>


                 <div className='post-paragraph'>

                    
                  <p>Watching the sunset by the ocean...[is] perfect for the occasion. </p>

                 </div>


                 <div className='post-media'>

                      <img src={Images} alt="Unexpected Error" />

                 </div>

                
                 <div className='post-actions'>
                  <div>

                   <Favorite style={{color:"red"}}/>
                   <ChatBubbleOutline/>
                   <Send/>

                  </div>
                  
                  <BookmarkBorderOutlined/>

                 </div>


              </div>



                <div className='post'>

                 <div className='post-profile'>
                       
                       <div>

                          <Labels icon={<AccountCircle className="profile-inputIcon"/>} />

                          <span>
                                
                                <p>Jordan Lee</p>
                                <p>5 hours ago · Public</p>

                          </span>

                       </div>

                       <div>
                         
                          <MoreHoriz/>

                       </div>


                 </div>


                 <div className='post-paragraph'>

                  <strong>"The best way to predict the future is to create it."</strong>    

                 </div>


                 <div className='post-media'></div>

                
                 <div className='post-actions'>
                  <div>

                   <FavoriteBorder/>
                   <ChatBubbleOutline/>
                   <Send/>

                  </div>
                  
                  <BookmarkBorderOutlined/>

                 </div>


              </div>



            </main>






            {/* Right Sidebar */}
            <aside className="sidebar right-sidebar">
          


           <div className='container'>
                 <div>

                      <h5>Trending Topics</h5>
                      <span style={{ color:" #b4b5b6"}}>{<Settings/>}</span>

                 </div>
               

                 <span style={{ marginBottom:15}} >

                   <p style={{fontWeight: "600", fontSize: ".7rem", color: "grey", marginBottom:5}}> Technology · Trending</p>
                   <p style={{fontWeight: "600", fontSize: ".9rem", color: "white", margin:2}}>#Web3    </p>
                   <p style={{fontWeight: "600", fontSize: ".6rem", color: "grey", margin:2}}>   12.5k Posts </p>


                 </span>

                  <span style={{ marginBottom:15}} >

                   <p style={{fontWeight: "600", fontSize: ".7rem", color: "grey", marginBottom:5}}> Politics · Trending</p>
                   <p style={{fontWeight: "600", fontSize: ".9rem", color: "white", margin:2}}>Digital Governance </p>
                   <p style={{fontWeight: "600", fontSize: ".6rem", color: "grey", margin:2}}>   8.2k Posts </p>


                 </span>


                  <span style={{ marginBottom:15}} >

                   <p style={{fontWeight: "600", fontSize: ".7rem", color: "grey", marginBottom:5}}> Lifestyle · Trending</p>
                   <p style={{fontWeight: "600", fontSize: ".9rem", color: "white", margin:2}}>#RemoteWork2024</p>
                   <p style={{fontWeight: "600", fontSize: ".6rem", color: "grey", margin:2}}> 22k Posts</p>


                 </span>

                


           </div>
           <div className='container'>

                 <div>

                      <h5>Active Contacts</h5>
                      <span  style={{ color:" #b4b5b6"}}>{<VideoCall/>}</span>

                 </div>

                       <Labels  icon={<AccountCircle className="side-icon" />} Label="David Willam's"  className="Users-profiles" />
               <br />  <Labels  icon={<AccountCircle className="side-icon" />} Label="Tyler Willow"  className="Users-profiles" />
               <br />  <Labels  icon={<AccountCircle className="side-icon" />} Label="Bianca Goverder"  className="Users-profiles" />


           </div>
               










            </aside>
        </div>
    );



}