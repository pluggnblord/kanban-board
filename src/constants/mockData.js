export const COLUMNS = {
  backlog: {
    id: 'backlog',
    title: 'Backlog',
    defaultWipLimit: Infinity
  },
  ready: {
    id: 'ready',
    title: 'Ready',
    defaultWipLimit: 5
  },
  inProgress: {
    id: 'inProgress',
    title: 'In Progress',
    defaultWipLimit: 3
  },
  finished: {
    id: 'finished',
    title: 'Finished',
    defaultWipLimit: Infinity
  }
};

export const USERS = [
  { id: 'user1', name: 'Анна Петрова', initials: 'АП', color: '#FF6B6B' },
  { id: 'user2', name: 'Иван Иванов', initials: 'ИИ', color: '#4ECDC4' },
  { id: 'user3', name: 'Мария Сидорова', initials: 'МС', color: '#45B7D1' },
  { id: 'user4', name: 'Алексей Смирнов', initials: 'АС', color: '#96CEB4' },
  { id: 'user5', name: 'Елена Кузнецова', initials: 'ЕК', color: '#FFEAA7' }
];

export const INITIAL_TASKS = {
  backlog: [
    {
      id: 'task1',
      title: 'Разработать интерфейс',
      description: 'Создать макеты и прототипы пользовательского интерфейса',
      assignee: null,
      comments: [],
      createdAt: new Date().toISOString()
    },
    {
      id: 'task2',
      title: 'Написать тесты',
      description: 'Unit и интеграционные тесты для основных модулей',
      assignee: 'user1',
      comments: [],
      createdAt: new Date().toISOString()
    }
  ],
  ready: [
    {
      id: 'task3',
      title: 'Настроить CI/CD',
      description: 'Автоматизация сборки и деплоя',
      assignee: 'user2',
      comments: [],
      createdAt: new Date().toISOString()
    }
  ],
  inProgress: [],
  finished: []
};