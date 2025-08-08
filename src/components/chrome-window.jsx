"use client"

import React, { useState, useCallback } from "react"
import ChromeTopBar from "./chrome-top-bar"
import ChromeContent from "./chrome-content"
import { Minus, Square, X, Copy } from 'lucide-react'
import "../App.css" // Import global CSS



export default function ChromeWindow() {
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isVisible, setIsVisible] = useState(true)

  const [tabs, setTabs] = useState([
    { id: "tab-home", title: "New Tab", type: 'google', content: "Welcome to your new tab!" },
    { id: "tab-v0", title: "v0", type: 'text', content: "This is the v0 tab content." },
  ])
  const [activeTabId, setActiveTabId] = useState(tabs[0].id)

  const handleMinimize = () => {
    setIsMinimized(true)
    setIsMaximized(false)
  }

  const handleMaximize = () => {
    setIsMaximized(!isMaximized)
    setIsMinimized(false)
  }

  const handleClose = () => {
    setIsVisible(false)
  }

  const addTab = useCallback(() => {
    const newTabId = `tab-${Date.now()}`
    const newTab = {
      id: newTabId,
      title: `New Tab ${tabs.length + 1}`,
      type: 'text',
      content: `Content for New Tab ${tabs.length + 1}`,
    }
    setTabs((prevTabs) => [...prevTabs, newTab])
    setActiveTabId(newTabId)
  }, [tabs.length])

  const removeTab = useCallback(
    (idToRemove) => {
      if (tabs.length === 1) {
        alert("Cannot close the last tab!")
        return
      }

      const tabIndexToRemove = tabs.findIndex((tab) => tab.id === idToRemove)
      const newTabs = tabs.filter((tab) => tab.id !== idToRemove)
      setTabs(newTabs)

      if (activeTabId === idToRemove) {
        const newActiveIndex = Math.max(0, tabIndexToRemove - 1)
        setActiveTabId(newTabs[newActiveIndex].id)
      }
    },
    [tabs, activeTabId]
  )

  const handleTabClick = useCallback((id) => {
    setActiveTabId(id)
  }, [])

  const activeTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0] // Fallback to first tab

  if (!isVisible) {
    return null
  }

  return (
    <div
      className={`chrome-window ${isMaximized ? "maximized" : ""} ${isMinimized ? "minimized" : ""}`}
      style={{
        width: isMaximized ? "100vw" : "900px",
        height: isMaximized ? "100vh" : "600px",
        borderRadius: isMaximized ? "0" : "8px",
        top: isMaximized ? "0" : "50%",
        left: isMaximized ? "0" : "50%",
        transform: isMaximized ? "none" : "translate(-50%, -50%)",
        transition: "all 0.2s ease-in-out",
      }}
    >
      <div className="window-header">
        <div className="window-controls">
          <button className="control-button" onClick={handleMinimize}>
            <Minus size={12} />
          </button>
          <button className="control-button " onClick={handleMaximize}>
            {isMaximized ? <Copy size={12} /> : <Square size={12} />}
          </button>
          <button className="control-button" onClick={handleClose}>
            <X size={12} />
          </button>
        </div>
      </div>
      {isMinimized ? (
        <div className="minimized-bar">
          <span>Chrome Window</span>
          <button onClick={() => setIsMinimized(false)}>Restore</button>
        </div>
      ) : (
        <>
          <ChromeTopBar
            tabs={tabs}
            activeTabId={activeTabId}
            onTabClick={handleTabClick}
            onAddTab={addTab}
            onRemoveTab={removeTab}
          />
          <ChromeContent activeTab={activeTab} />
        </>
      )}
    </div>
  )
}
