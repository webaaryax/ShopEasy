import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav className="rounded-2xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
        <li>
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-medium text-gray-600 transition hover:text-gray-900"
          >
            <Home className="h-4 w-4" />
            Home
          </Link>
        </li>

        {items.map((item, index) => (
          <React.Fragment key={`${item.label}-${index}`}>
            <li>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </li>
            <li>
              {item.to ? (
                <Link
                  to={item.to}
                  className="font-medium text-gray-600 transition hover:text-gray-900"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-gray-900">{item.label}</span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
};

export default Breadcrumbs;