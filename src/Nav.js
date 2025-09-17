const Nav = ({search,setsearch,handleSubmit}) => {
  return (
    <nav className="Nav">   
        <form className="searchForm" onSubmit={handleSubmit}>
            <input 
                type="text" 
                placeholder="Search..." 
                aria-label="Search" 
                value={search}
                onChange={(e) => setsearch(e.target.value)}
            />
        </form>
        <div className="nav-Links">
          <a href="/">Home</a>
          <a href="/post">NewPost</a>  
          <a href="/about">About</a>
        </div>
        
    </nav>
  )
}   
export default Nav;