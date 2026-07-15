import { ChevronsLeft, ChevronsRight } from "lucide-react";

export default function Sidebar({
  items,
  activeId,
  collapsed,
  onSelect,
  onToggleCollapse,
}) {
  return (
    <nav
      className={`sidebar${collapsed ? " is-collapsed" : ""}`}
      data-tour="left-toolbar"
    >
      {items.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`sidebar__item${activeId === id ? " is-active" : ""}`}
          onClick={() => onSelect(id)}
          title={label}
        >
          <Icon size={22} strokeWidth={1.8} />
          {!collapsed && <span>{label}</span>}
        </button>
      ))}

      <div className="sidebar__spacer" />

      <button
        className="sidebar__collapse"
        onClick={onToggleCollapse}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronsRight size={22} /> : <ChevronsLeft size={22} />}
      </button>
    </nav>
  );
}
