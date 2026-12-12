import "./globals.css";
import { useState } from "react";

export default function Root({
  children,
}: {
  children: React.ReactNode;
}) {
  return <html lang="en">{children}</html>;
}