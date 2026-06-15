# Student Form

A simple HTML, CSS, and JavaScript project that allows users to add student details through a form and view them in a dynamic table with delete functionality.

## Features

- Form with validation (Name, Age, Gender, Course, Email)
- Adds submitted student data as a new row in a table
- Delete button to remove individual entries
- Responsive and clean UI with Google Fonts (Noto Serif)

## Form Fields

| Field  | Type     | Validation                  |
|--------|----------|------------------------------|
| Name   | Text     | Required, minimum 3 characters |
| Age    | Number   | Required, minimum 18         |
| Gender | Radio    | Required (Male/Female)       |
| Course | Dropdown | Required (JavaScript, Python, Java, HTML) |
| Email  | Email    | Required, valid email format |

## Project Structure

```
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Use

1. Clone or download this repository.
2. Open `index.html` in any web browser.
3. Fill out the form and click **Save**.
4. The entered details will appear in the table below.
5. Click **Delete** to remove an entry from the table.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Google Fonts

## License

This project is open source and free to use.
