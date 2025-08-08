import React from "react"
import { Search, Mic, Camera, Sparkles, Plus } from 'lucide-react'
import "../App.css" // Import global CSS


export default function ChromeContent({ activeTab }) {
  if (activeTab.type === 'google') {
    return (
      <div className="chrome-content google-page">
        <div className="google-logo">Google</div>
        <div className="main-search-bar">
          <Search size={18} className="main-search-icon" />
          <input type="text" placeholder="Search Google or type a URL" className="main-search-input" />
          <Mic size={18} className="main-search-icon" />
          <Camera size={18} className="main-search-icon" />
          <button className="main-ai-mode-button">
            <Sparkles size={16} /> AI Mode
          </button>
        </div>
        <div className="shortcuts">
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>CreepJS</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>v0</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>Techlife</span>
          </div>
          <div className="shortcut-item">
            <div className="shortcut-icon"></div>
            <span>Web Store</span>
          </div>
          <div className="shortcut-item add-shortcut">
            <Plus size={24} />
            <span>Add shortcut</span>
          </div>
        </div>
        <button className="customize-chrome-button">
          <Sparkles size={14} /> Customize Chrome
        </button>
      </div>
    )
  } else {
    return (
      <div className="chrome-content generic-page">
        <div className="tab-specific-content">
          <h2>{activeTab.title}</h2>
          <p>{activeTab.content}</p>
        </div>
      </div>
    )
  }
}
