/*
TODO (Header.jsx):
Create the entire Header component.

Requirements:
- Show the site title and a one-sentence description.
- Show summary numbers: totalPosts, totalLikes, totalDislikes.
*/

export default function Header({ totalPosts, totalLikes, totalDislikes }) {
  // TODO: Replace return null with your JSX
  return (
   <header className="header">
      <div>
        <h1>GridBlog</h1>
        <p>A React blog with CSS Grid layout.</p>
      </div>
      <div className="headerStats">
        <span>📝 Posts: <strong>{totalPosts}</strong></span>
        <span>👍 Likes: <strong>{totalLikes}</strong></span>
        <span>👎 Dislikes: <strong>{totalDislikes}</strong></span>
      </div>
    </header>
  );
}



