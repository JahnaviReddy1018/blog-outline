 import profilepic from './assets/jaan.jpeg';
 function Blog() {
    return (
        <>
        <div className="blog">

        <div className="container">
            <img class="pic"src={profilepic} alt="Profile Picture"/>
            <h1 class="name">Jahnavi</h1>
            <p class="content">Tech Enthusiast and Content Writer</p>
        </div>
         
        <div className="bar">
            <ul>
                <li><a href= "#">Home</a> </li> 
                <li><a href= "#">About Me</a> </li> 
                <li><a href= "#">Contact</a> </li> 

            </ul>
             
        </div>
        </div>
        <footer className ="footer">
            <p>&copy; 2026 My Blog. All rights reserved.</p>
        </footer>
        
         

        
        
        </>

         
    );

 }
 export default Blog;
 