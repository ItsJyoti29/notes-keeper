function Header({ darkMode, toggleTheme }) {
  return (
    <header>
      <h1>📝 Notes Keeper</h1>
      <button className="theme-toggle" onClick={toggleTheme}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
    </header>
  );
}

export default Header;
