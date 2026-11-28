
function Header({ platform, count, savedCount }) {
  return (
    <header className="header">
      <h1>{platform}</h1>
      <p>
        {count} סדרות בקטלוג · ★ שמורות: {savedCount}
      </p>
    </header>
  );
}

export default Header;
