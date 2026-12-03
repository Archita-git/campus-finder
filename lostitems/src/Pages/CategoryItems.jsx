import React, { useState, useEffect, useCallback, useContext } from "react";
import "./CategoryItem.css";
import { ItemContext } from "../Context/ItemContext";
import { AuthContext } from "../Context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";

const CategoryItems = ({ category, goBack }) => {
  const { itemcon, handleResolve } = useContext(ItemContext);
  const { user } = useContext(AuthContext);

  const selectedCat = itemcon.find(
    (cat) => cat.category.toLowerCase() === category.toLowerCase()
  );

  const [statusFilter, setStatusFilter] = useState("All");
  const [viewMode, setViewMode] = useState("swipe"); // "swipe" (Bumble/Tinder-style) or "grid"
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const filteredItems = (selectedCat?.items || [])
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .filter((item) => statusFilter === "All" || item.status === statusFilter);

  // Reset index when filter or category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [statusFilter, category]);

  // Ensure index is within bounds if items change
  const validIndex =
    filteredItems.length > 0
      ? Math.min(currentIndex, filteredItems.length - 1)
      : 0;

  // Normalize Mongo ID so comparison works
  const normalizeId = (val) => {
    if (!val) return "";
    return val.toString().replace(/[^a-zA-Z0-9]/g, "");
  };

  const loggedUserId = normalizeId(user?._id || user?.id);

  const handleClick = async (item) => {
    const ownerId = normalizeId(item.uploadedBy?._id || item.uploadedBy);

    if (ownerId !== loggedUserId) {
      alert("⚠ Only the uploader can resolve this item.");
      return;
    }

    await handleResolve(item._id);
  };

  const handlePrev = useCallback(() => {
    if (validIndex > 0) {
      setDirection(-1);
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
  }, [validIndex]);

  const handleNext = useCallback(() => {
    if (validIndex < filteredItems.length - 1) {
      setDirection(1);
      setCurrentIndex((prev) => Math.min(filteredItems.length - 1, prev + 1));
    }
  }, [validIndex, filteredItems.length]);

  const handleDragEnd = (e, { offset, velocity }) => {
    const swipeThreshold = 50;
    if (offset.x < -swipeThreshold || velocity.x < -300) {
      // Swiped left -> move to next
      handleNext();
    } else if (offset.x > swipeThreshold || velocity.x > 300) {
      // Swiped right -> move to previous
      handlePrev();
    }
  };

  // Keyboard navigation for desktop users
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewMode !== "swipe") return;
      if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext, viewMode]);

  const swipeVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 200 : dir < 0 ? -200 : 0,
      opacity: 0,
      scale: 0.94,
      rotate: dir > 0 ? 3 : dir < 0 ? -3 : 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: { duration: 0.35, ease: "easeOut" },
    },
    exit: (dir) => ({
      x: dir > 0 ? -200 : 200,
      opacity: 0,
      scale: 0.94,
      rotate: dir > 0 ? -3 : 3,
      transition: { duration: 0.25, ease: "easeIn" },
    }),
  };

  const renderItemCard = (item, isSwipe = false) => {
    const ownerId = normalizeId(item.uploadedBy?._id || item.uploadedBy);
    const isOwner = ownerId === loggedUserId;
    const isResolved = item.status === "Resolved";

    return (
      <div
        className={`item-row ${isResolved ? "disabled" : ""} ${
          isSwipe ? "swipe-card-inner" : ""
        }`}
        key={item._id}
      >
        <div className="item-header">
          <span className={`status-tag ${item.status.toLowerCase()}`}>
            {item.status}
          </span>

          {isOwner ? (
            <button
              className="mark-btn"
              disabled={isResolved}
              onClick={() => handleClick(item)}
            >
              {isResolved ? "Resolved" : "Resolve"}
            </button>
          ) : (
            !isResolved && (
              <span className="not-owner">Only uploader can resolve</span>
            )
          )}
        </div>

        <div className="item-body">
          <img src={item.image || "/default.jpg"} alt={item.name} />
          <div className="item-details">
            <h3>{item.name}</h3>
            {item.description && (
              <p className="item-desc">
                <strong>Description:</strong> {item.description}
              </p>
            )}
            <p>
              <strong>Category:</strong> {item.category || category}
            </p>
            <p>
              <strong>Location:</strong> {item.location}
            </p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(item.createdAt || item.date).toLocaleDateString("en-IN")}
            </p>
            <p>
              <strong>Contact:</strong> {item.contact}
            </p>
            <p>
              <strong>Email:</strong> {item.email}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const currentItem = filteredItems[validIndex];

  return (
    <div className="category-items-page">
      <button className="back-btn" onClick={goBack}>
        ← Back to Categories
      </button>
      <h2 className="cat-items-title">{category}</h2>

      {/* TOOLBAR: Filter Dropdown & View Mode Switcher */}
      <div className="category-items-toolbar">
        <div className="filters">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Statuses</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        <div className="view-mode-toggle">
          <button
            type="button"
            className={`mode-btn ${viewMode === "swipe" ? "active" : ""}`}
            onClick={() => setViewMode("swipe")}
          >
            Swipe View
          </button>
          <button
            type="button"
            className={`mode-btn ${viewMode === "grid" ? "active" : ""}`}
            onClick={() => setViewMode("grid")}
          >
            Grid View
          </button>
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <p className="no-items-message">No items found.</p>
      ) : viewMode === "swipe" ? (
        /* ---------- BUMBLE / TINDER-STYLE SWIPE INTERFACE ---------- */
        <div className="swipe-browsing-section">
          {/* Item Counter */}
          <div className="swipe-counter-bar">
            <span className="item-counter-badge">
              {validIndex + 1} of {filteredItems.length}
            </span>
            <p className="swipe-hint">
              Swipe left/right or use arrow buttons to browse
            </p>
          </div>

          <div className="swipe-card-viewport">
            <AnimatePresence mode="wait" custom={direction}>
              {currentItem && (
                <motion.div
                  key={currentItem._id || validIndex}
                  custom={direction}
                  variants={swipeVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.65}
                  onDragEnd={handleDragEnd}
                  className="swipe-card-wrapper"
                >
                  {renderItemCard(currentItem, true)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Navigation Controls */}
          <div className="swipe-controls">
            <button
              className="swipe-nav-btn prev-btn"
              onClick={handlePrev}
              disabled={validIndex === 0}
              aria-label="Previous item"
            >
              ← Previous
            </button>
            <span className="swipe-control-counter">
              {validIndex + 1} / {filteredItems.length}
            </span>
            <button
              className="swipe-nav-btn next-btn"
              onClick={handleNext}
              disabled={validIndex >= filteredItems.length - 1}
              aria-label="Next item"
            >
              Next →
            </button>
          </div>
        </div>
      ) : (
        /* ---------- STANDARD VERTICAL / GRID LIST ---------- */
        <div className="category-items-list">
          {filteredItems.map((item) => renderItemCard(item, false))}
        </div>
      )}
    </div>
  );
};

export default CategoryItems;
