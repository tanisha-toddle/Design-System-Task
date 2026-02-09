export function gradeComparator(a: unknown, b: unknown, sortOrder: "asc" | "desc") {

  const gradeOrder = [ "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F",];

  const valueA = gradeOrder.indexOf(String(a));
  const valueB = gradeOrder.indexOf(String(b));

  return sortOrder === "asc" ? valueA - valueB : valueB - valueA;

}
