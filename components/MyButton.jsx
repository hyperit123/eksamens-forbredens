// components/MyButton.jsx
'use client';

export default function MyButton() {
    function handleClick() {
        alert('hi');
    }

    return (
        <button onClick={handleClick}>
            Submit
        </button>
    );
}