import { faker } from '@faker-js/faker';

export const generateRandomMessage = () => {
  const messageTypes = [
    () => faker.lorem.sentence(),
    () => `${faker.lorem.sentence()} ${faker.internet.emoji()}`,
    () => `Question: ${faker.lorem.sentence().replace(/\.$/, '?')}`,
    () => `Important: ${faker.lorem.words(10)}!`,
    () => `${faker.hacker.phrase()} ${faker.internet.emoji()}`,
    () => `Meeting: ${faker.date.soon({ days: 7 }).toLocaleDateString()} - ${faker.lorem.words(5)}`
  ];

  const randomType = faker.helpers.arrayElement(messageTypes);
  return randomType();
};

export const generateRandomChat = (count: number) => {
  return Array.from({ length: count }, () => ({
    _id: faker.database.mongodbObjectId(),
    content: generateRandomMessage(),
    senderId: {
      _id: faker.database.mongodbObjectId(),
      fullName: faker.person.fullName()
    },
    timestamp: faker.date.recent({ days: 7 }).toISOString(),
    startupId: faker.database.mongodbObjectId()
  }));
};