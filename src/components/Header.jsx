<Header platform="SeiresHub" count={5}/>

function Header({platform,count})
{
    <header className="header">
  <h1 className="header__logo">{platform}</h1>
  <p className="header__count">{count} סדרות בקטלוג</p>
</header>
}
export default Header;