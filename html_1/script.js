// This function is called when a dropdown header is clicked.
// "element" is the button that was clicked.

function toggleDropdown(element) {
    // Find the content panel right after the button
    const content = element.nextElementSibling;

    // Toggle (add or remove) the "show" class
    content.classList.toggle("show");

    // Update the aria-expanded attribute for accessibility
    // If content is now showing, set to "true", otherwise "false"
    const isOpen = content.classList.contains("show");
    element.setAttribute("aria-expanded", isOpen ? "true" : "false");
}
