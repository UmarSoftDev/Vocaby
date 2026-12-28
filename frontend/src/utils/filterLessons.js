export function filterLessons(lessons, searchQuery, selectedCategory) {
  // ✅ Prevent runtime error
  if (!Array.isArray(lessons)) return [];

  const filteredData = lessons.filter((lesson) => {
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory
      ? lesson.category.toLowerCase() === selectedCategory.toLowerCase()
      : true;

    return matchesSearch && matchesCategory;
  });

  return filteredData;
}
