import React from "react";
import "./BookList.css";
import habit from "../assets/habit.jpg";
import first90 from "../assets/first90.jpg";

const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    review:
      "A powerful guide to building good habits and breaking bad ones with small consistent changes.",
    rating: "4.8",
    image: habit,
  },
  {
    id: 2,
    title: "The First 90 Days",
    author: "Michael Watkins",
    review:
      "A practical roadmap for leaders transitioning into new roles.",
    rating: "4.5",
    image: first90,
  },
];

const BookList = () => {
  return (
    <div className="booklist">
      <h1 className="booklist-title">Explore Our Collection</h1>

      <div className="book-container">
        {books.map((book) => (
          <div key={book.id} className="book-card">
            <img src={book.image} alt={book.title} />

            <div className="book-content">
              <h2>{book.title}</h2>
              <h4>by {book.author}</h4>
              <p>{book.review}</p>

              <div className="book-footer">
                <span className="rating">⭐ {book.rating}</span>
                <button>Read More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;
