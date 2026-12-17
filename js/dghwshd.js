
      const rows = document.querySelectorAll("#myTableBody tr");

rows.forEach((row, index) => {
    setTimeout(() => {
        row.classList.add("show");
    }, index * 2500);
});
    