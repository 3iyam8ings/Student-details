## Summary
1. We define an array of student objects. Each object holds a student’s name, marks, class, and address. This is our data set we’ll display and search.
2. We select the HTML element with the class "container" and store it in a variable. This is where we’ll display our student cards.
3. We select the search input box by its unique ID and store it. This allows us to read what the user types.
4. We select the search button by its ID and store it. We’ll attach a click action to this button.
5. We create a function called renderStudents, which takes a list of students and displays them as cards. This function keeps our code modular, so we can call it anytime we want to update the display.
6. Inside renderStudents, if the container doesn’t exist on the page, we exit early—this is a safety check to avoid errors.
7. If the list of students is empty, we show a “No student found” message. This ensures users get feedback if nothing matches their search.
8. Otherwise, we generate HTML for each student in the list using map. Each student becomes a nicely styled card showing their details.
9. We join all the student cards into one big HTML string and insert them into the container. This updates what’s displayed on the page.
10. We create a handleSearch function to handle user searches. It reads what’s typed in the search box, converts it to lowercase for comparison, and filters students by name.
11. After filtering, we call renderStudents again, but this time with only the matching students. This updates the display to show only the search results.
12. We add an event listener to the search button, so when it’s clicked, we run the handleSearch function.
13. We also add an event listener to the search input box. If the user presses Enter, we run handleSearch. This makes searching smooth with both click and keyboard.
14. Finally, we initially call renderStudents with all students when the page loads. This ensures the full list is shown at the start.