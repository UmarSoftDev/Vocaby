export function filterUsers(userData, searchQuery, filterRole) {
  const filteredData = userData.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterRole ? user.role === filterRole : true;

    return matchesSearch && matchesFilter;
  });

  return filteredData;
}
