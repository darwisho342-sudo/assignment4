export function fetchTasks() {
  const tasks = [
    { id: 1, title: 'Study JavaScript', completed: false },
    { id: 2, title: 'Practice DOM', completed: true },
    { id: 3, title: 'Read Async Patterns', completed: false }
  ];

  return new Promise(resolve => {
    setTimeout(() => resolve(tasks), 1500);
  });
}
