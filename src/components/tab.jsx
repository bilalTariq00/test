import React from "react"
import { X } from 'lucide-react'
import "../App.css" // Import global CSS


export default function Tab({ id, title, isActive, onClick, onClose }) {
  const handleCloseClick = (e) => {
    e.stopPropagation() // Prevent tab from becoming active when closing
    onClose(id)
  }

  return (
    <div className={`tab ${isActive ? "active" : ""}`} onClick={() => onClick(id)}>
      <span className="tab-title">{title}</span>
      <button className="tab-close-button" onClick={handleCloseClick}>
        <X size={12} />
      </button>
    </div>
  )
}
