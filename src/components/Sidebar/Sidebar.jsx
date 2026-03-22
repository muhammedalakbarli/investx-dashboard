import './Sidebar.scss';

const Sidebar = () => {
  const menuItems = [
    { id: 1, name: 'Dashboard', icon: '📊' },
    { id: 2, name: 'Markets', icon: '📈' },
    { id: 3, name: 'Portfolio', icon: '💼' },
    { id: 4, name: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <h2>Invest<span>X</span></h2>
      </div>
      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-item">
            <span className="icon">{item.icon}</span>
            <span className="name">{item.name}</span>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;