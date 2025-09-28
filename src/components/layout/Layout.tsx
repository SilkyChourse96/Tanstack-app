import React from "react";
import { Outlet } from "@tanstack/react-router";
import styles from "./Layout.module.css";

export default function Layout() {
  return (
    <div className={styles.rootLayout}>
      <Outlet />
    </div>
  );
}

export function NotFound() {
  return (
    <div className={styles.notFound}>
      <h1>404 - Page not found</h1>
      <p>The page you're looking for doesn't exist.</p>
    </div>
  );
}
